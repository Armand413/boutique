-- 0015 : plus de plafond de crédit client (demande du client, D100). La règle de validation d'une
-- vente est recréée à l'identique, sans le contrôle SALE_CREDIT_LIMIT : une vente à crédit reste
-- possible pour tout client, quel que soit son reste dû. Le client et la date d'échéance restent exigés
-- (contrainte CHECK de la table sales). La colonne customers.credit_limit est gardée pour l'historique ; elle n'est
-- plus lue ni écrite par l'application.

DROP TRIGGER trg_sales_complete;

CREATE TRIGGER trg_sales_complete BEFORE UPDATE OF status ON sales
WHEN OLD.status = 'held' AND NEW.status = 'completed'
BEGIN
  SELECT RAISE(ABORT, 'SALE_EMPTY: une vente sans ligne ne peut pas être validée')
  WHERE NOT EXISTS (SELECT 1 FROM sale_lines l WHERE l.sale_id = NEW.id);
  SELECT RAISE(ABORT, 'SALE_TOTALS: le sous-total ne correspond pas aux lignes')
  WHERE NEW.subtotal IS NOT (SELECT sum(l.quantity * l.unit_price) FROM sale_lines l
                             WHERE l.sale_id = NEW.id AND l.line_type <> 'kit_component')
     OR NEW.discount_total IS NOT (SELECT sum(l.discount) FROM sale_lines l
                                   WHERE l.sale_id = NEW.id AND l.line_type <> 'kit_component');
  SELECT RAISE(ABORT, 'SALE_PAYMENTS: le montant payé ne correspond pas aux paiements')
  WHERE NEW.amount_paid IS NOT coalesce((SELECT sum(p.amount) FROM payments p WHERE p.sale_id = NEW.id), 0);
  SELECT RAISE(ABORT, 'SALE_SERIAL_REQUIRED: chaque article suivi doit porter son unité')
  WHERE EXISTS (SELECT 1 FROM sale_lines l JOIN product_variants v ON v.id = l.variant_id
    JOIN products p ON p.id = v.product_id
    WHERE l.sale_id = NEW.id AND p.tracking_mode <> 'none' AND l.serial_unit_id IS NULL);
END;
