-- 0016 : garantie par défaut à 0 mois (demande du client, D107). Les familles et catégories proposaient
-- 12 mois, repris par le formulaire « Nouveau produit » et l'import quand la colonne est vide. Seule la
-- valeur proposée change : la garantie déjà enregistrée sur chaque produit, et sur les ventes passées, reste
-- telle quelle. L'administrateur peut toujours fixer une garantie par catégorie ou par produit.

UPDATE categories SET default_warranty_months = 0 WHERE default_warranty_months <> 0;
