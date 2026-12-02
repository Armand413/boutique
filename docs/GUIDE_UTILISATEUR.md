# Bouba Store — Mode d'emploi

_Logiciel conçu par **2KConception**. © 2026 2KConception. Tous droits réservés._

Ce mode d'emploi décrit toutes les fonctions de l'application, pour le patron, le gérant et les vendeurs. Il suit
l'ordre d'une journée de travail : installer, se connecter, vendre, gérer le stock, contrôler, sauvegarder. Les
captures viennent de l'application, remplie avec les données de démonstration.

L'application fonctionne **entièrement sans Internet**. Toutes les données restent sur l'ordinateur de la boutique,
chiffrées.

## En bref : une journée à la caisse

1. **Se connecter** avec son identifiant (ou son code PIN de caisse).
2. **Caisse › Ouvrir la caisse** avec le fond de caisse compté.
3. Pour chaque client : choisir les articles dans les listes **Famille › Catégorie › Article**, les rechercher par leur nom ou les scanner,
   ajuster les quantités, saisir un **prix convenu** si le prix se discute, puis **F4** pour encaisser.
4. **F8** met un client en attente le temps d'en servir un autre.
5. En fin de journée : **Clôturer la caisse** en saisissant l'argent compté.
6. Le soir : une **sauvegarde** sur clé USB (Paramètres › Sauvegardes › Sauvegarder maintenant).

## Sommaire

1. [Installer l'application](#1-installer-lapplication)
2. [Premier lancement](#2-premier-lancement)
3. [Se connecter, verrouiller, se déconnecter](#3-se-connecter-verrouiller-se-déconnecter)
4. [Se repérer dans l'application](#4-se-repérer-dans-lapplication)
5. [Vendre à la caisse](#5-vendre-à-la-caisse)
6. [Ventes, retours et annulations](#6-ventes-retours-et-annulations)
7. [Clients, crédits et échéancier](#7-clients-crédits-et-échéancier)
8. [Devis et livraisons](#8-devis-et-livraisons)
9. [Produits, caractéristiques et kits](#9-produits-caractéristiques-et-kits)
10. [Stock, entrées de marchandise et fournisseurs](#10-stock-entrées-de-marchandise-et-fournisseurs)
11. [Inventaire](#11-inventaire)
12. [Garantie et SAV](#12-garantie-et-sav)
13. [Tableau de bord et rapports](#13-tableau-de-bord-et-rapports)
14. [Utilisateurs et journal d'audit](#14-utilisateurs-et-journal-daudit)
15. [Paramètres](#15-paramètres)
16. [Sauvegarde et restauration](#16-sauvegarde-et-restauration)
17. [Mettre à jour l'application](#17-mettre-à-jour-lapplication)
18. [En cas de problème](#18-en-cas-de-problème)
19. [Raccourcis clavier](#19-raccourcis-clavier)

## 1. Installer l'application

**Poste conseillé** : Windows 10 ou 11 (64 bits), 4 Go de mémoire au minimum, 500 Mo libres, disque SSD de
préférence, écran de 1366 × 768 au moins.

1. Double-cliquez sur `Bouba-Store-Setup-<version>.exe`.
2. Si Windows affiche « Windows a protégé votre ordinateur », vérifiez que le fichier vient bien de votre prestataire,
   puis cliquez sur **Informations complémentaires** › **Exécuter quand même**. Cet avertissement disparaît quand
   l'installateur est signé par un certificat de signature de code.
3. Choisissez le dossier d'installation (celui proposé convient) et cliquez sur **Installer**. L'installation se fait
   pour votre compte Windows : aucun droit d'administrateur n'est demandé.
4. À la fin, laissez cochée la case qui lance l'application.

L'installation crée un raccourci **Bouba Store** sur le bureau et dans le menu Démarrer.

**Où sont les données ?** Dans `%APPDATA%\Bouba Store\donnees` (base chiffrée, clés protégées, sauvegardes
automatiques). Ce dossier est distinct du programme : une mise à jour ou une réinstallation ne l'écrase jamais.

**Désinstaller** : Paramètres de Windows › Applications › Bouba Store › Désinstaller. Le programme et ses
raccourcis sont supprimés ; **les données de la boutique sont conservées**, pour qu'une réinstallation les retrouve.
Pour les effacer vraiment (ordinateur vendu ou donné), supprimez ensuite à la main le dossier
`%APPDATA%\Bouba Store`, après avoir fait une sauvegarde sur une clé USB.

## 2. Premier lancement

L'assistant demande :

- le **nom de la boutique** ;
- votre **nom complet** ;
- l'**identifiant** et le **mot de passe** du compte administrateur (au moins 10 caractères, sans votre identifiant,
  pas un mot de passe courant).

Il affiche ensuite la **clé de récupération**, une seule fois. **Recopiez-la sur papier et rangez-la hors de la
boutique.** Elle sert à retrouver l'accès si le mot de passe administrateur est perdu ou si Windows est réinstallé.
Sans elle, et sans sauvegarde, les données chiffrées ne peuvent pas être récupérées.

Vous changez d'ordinateur ? Sur l'écran de bienvenue, choisissez **Restaurer une sauvegarde** au lieu de créer une
boutique (voir [16](#16-sauvegarde-et-restauration)).

Après l'installation, pensez à :

1. garder la **clé de récupération** en lieu sûr : elle permet aussi de restaurer une sauvegarde sur un autre
   ordinateur. Les sauvegardes automatiques fonctionnent dès l'installation, sans rien régler ;
2. remplir les **informations de la boutique** (Paramètres › Boutique) : elles s'impriment sur les tickets et les
   factures ;
3. créer les comptes des **vendeurs** et du **gérant** (Utilisateurs) ;
4. importer vos produits (voir [9](#9-produits-caractéristiques-et-kits)) ;
5. choisir les **modules** utiles (Paramètres › Modules) : **Fournisseurs**, **Livraisons** et **Garantie et SAV**
   sont désactivés au départ pour garder l'application simple. Activez-les si vous en avez besoin : ils
   apparaissent alors dans les menus, sans rien perdre.

## 3. Se connecter, verrouiller, se déconnecter

![Écran de connexion](images/connexion.png)

- **Mot de passe** : identifiant et mot de passe.
- **Code PIN** : connexion rapide du vendeur en caisse. Un PIN ne donne que les droits de caisse ; pour une opération
  qui demande plus, l'application demande de se connecter avec le mot de passe.

Après plusieurs essais manqués, l'application impose un délai qui augmente, puis bloque temporairement le compte.

Un compte créé par l'administrateur reçoit un **mot de passe provisoire**, à changer à la première connexion.

La session se **verrouille seule** après une période d'inactivité (5 minutes par défaut, réglable dans Paramètres ›
Sécurité). Pour verrouiller tout de suite en quittant le comptoir : **Ctrl+L** ou **Verrouiller la session** en bas de
la barre latérale. **Se déconnecter** ferme la session.

**Mot de passe administrateur perdu** : sur l'écran de connexion, choisissez **Récupérer le compte administrateur** et
saisissez la clé de récupération. Une nouvelle clé est alors générée : recopiez-la.

## 4. Se repérer dans l'application

![Tableau de bord](images/tableau-de-bord.png)

- **Barre latérale** : les modules. Ceux que votre rôle ne permet pas n'apparaissent pas.
- **En-tête** : fil d'Ariane et bouton retour, indicateur d'**alertes de stock**, recherche globale.
- **Recherche globale (Ctrl+K)** : un produit, un client, une facture, ou un écran.
  Flèches pour choisir, Entrée pour ouvrir, Échap pour fermer.
- **Apparence** (Paramètres › Apparence) : thème clair, sombre ou celui de Windows, taille du texte, langue (français
  ou anglais). Ces réglages sont propres à l'ordinateur.
- **Taille de l'écran** : l'interface s'ajuste d'elle-même à la fenêtre et à la mise à l'échelle de Windows (125 %,
  150 %) pour que tout tienne ; sur un petit écran, la fenêtre s'ouvre en plein écran.

Les trois rôles :

| Rôle               | Ce qu'il peut faire                                                                                                                                                                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vendeur**        | Caisse, encaissement, impression, devis, clients, consultation des produits et du stock (et livraisons, garantie si ces modules sont activés). Son tableau de bord ne montre que les **ventes du jour**. Ne voit **jamais** les prix d'achat ni les marges. |
| **Gérant**         | En plus : produits et prix, prix d'achat et marges, entrées et sorties de stock, inventaires, fournisseurs, annulations et retours, rapports et exports.                                                                                                    |
| **Administrateur** | Tout, y compris les utilisateurs, les paramètres, les sauvegardes, la mise à jour et le journal d'audit.                                                                                                                                                    |

## 5. Vendre à la caisse

![Caisse](images/caisse.png)

### Ouvrir la caisse

En début de journée, saisissez le **fond de caisse** compté dans le tiroir et cliquez sur **Ouvrir la caisse**.

### Composer le panier

- **Choisir un article** : dans **Ajouter un article**, choisissez la **Famille** (Téléphonie, Électronique et
  audio…), puis la **Catégorie** et la sous-catégorie si elles existent, puis l'**Article** dans la dernière liste
  (une ligne par variante, avec le prix et le stock). On peut s'arrêter à n'importe quel niveau : la liste des
  articles montre tout ce qu'il contient, quel qu'en soit le nombre (dans la liste ouverte, tapez les premières
  lettres d'un article pour y sauter). La même façon de choisir sert à l'entrée de stock, aux sorties
  et transferts, aux devis et à la composition d'un kit.
- **Rechercher un article** : tapez quelques lettres du nom, de la marque, du modèle, de la référence ou du
  code-barres dans le champ **Rechercher un article ou scanner un code-barres** (ex. « galax », « câble »). Les
  articles trouvés s'affichent dessous, tous, sans limite, **les plus proches de la saisie d'abord** : le nom
  identique, puis les noms qui commencent par la saisie, puis ceux qui la contiennent, puis les autres (marque,
  modèle, catégorie). Faites défiler la liste pour voir la suite ; cliquez sur le bon, ou descendez avec les flèches
  et validez par **Entrée**. Le même ordre vaut pour Ctrl+K et pour la recherche de la liste des produits (tri
  « Nom »). **Échap** ferme la liste. Cette recherche existe aussi à l'entrée de stock, aux sorties et transferts,
  aux devis, dans la composition d'un kit et dans la liste des produits.
- **Lecteur de codes-barres** : le curseur est dans ce même champ ; scannez le code-barres de l'article. Un bip
  confirme le scan.
- **Pas d'IMEI ni de numéro de série** à saisir : téléphones, téléviseurs, panneaux… se vendent par quantité, comme
  n'importe quel article.
- **Kit** (ex. kit solaire) : il s'ajoute comme un seul article ; ses composants sortent du stock à la validation.
  Si un composant manque, la vente est refusée en entier.
- **Service** (livraison, installation) : ligne sans stock.
- Quantité : boutons − et +, ou saisie directe. Corbeille pour retirer une ligne.
- **Prix convenu** : le prix se discute ? Saisissez sur la ligne le **prix unitaire convenu** avec le client (le prix
  affiché apparaît en grisé). Le total se recalcule, quantité comprise. La réduction accordée est limitée selon le
  rôle (10 % du prix pour un vendeur et 30 % pour un gérant par défaut, réglable dans Paramètres › Sécurité) et le
  prix ne descend jamais sous le **prix minimum** de l'article.
- **Client** : **Choisir un client** pour le retrouver par nom ou téléphone. S'il n'existe pas, cliquez sur
  **Nouveau client**, saisissez son nom et son téléphone, puis **Créer et choisir**. Il est obligatoire pour une
  vente à crédit ou une livraison.

### Encaisser (F4)

![Encaissement](images/encaissement.png)

Saisissez les montants reçus par moyen de paiement : **espèces**, **Orange Money**, **Moov Money**,
**Telecel Money**, **Wave**, ou plusieurs à la fois (paiement mixte). Pour un paiement mobile, notez le **n° de
transaction**. La monnaie à rendre s'affiche.

- **Paiement partiel / crédit** : encaissez un acompte et répartissez le reste en **échéances** (dates et montants).
  Il n'y a **pas de plafond de crédit** : tout client peut acheter à crédit ; le client et les échéances restent
  obligatoires, et sa dette apparaît sur sa fiche et dans l'échéancier.
- **Livraison** (module Livraisons activé) : cochez la case, puis indiquez l'adresse et la date prévue.

**Valider la vente** enregistre en une seule fois le panier, les paiements et les sorties de stock : soit tout est
enregistré, soit rien. Le récapitulatif propose le **ticket**, la **facture A4**, le **bon de garantie** et le **bon
de livraison**.

### Mettre en attente (F8)

Un client hésite ? **F8** met le panier de côté pour servir le suivant ; **Paniers en attente** permet de le reprendre.

### Espèces et clôture

- **Entrée d'espèces** et **Sortie d'espèces** (achat de crédit, dépôt en banque…) avec un motif.
- **Clôturer la caisse** en fin de journée : l'application affiche les totaux par moyen de paiement et le montant
  attendu dans le tiroir ; saisissez l'argent réellement compté ; l'écart est enregistré. Les paiements Orange Money,
  Moov Money, Telecel Money et Wave sont totalisés à part : ils ne sont pas dans le tiroir.

## 6. Ventes, retours et annulations

![Ventes](images/ventes.png)

**Ventes** liste toutes les ventes (filtres par période, vendeur, client, état). Le détail montre les articles, les
prix, les paiements, les échéances et les retours. Il permet de **réimprimer** le ticket, la facture et le bon de
garantie.

- **Retour** (gérant ou administrateur) : article par article, avec un motif ; l'article revient en stock ou part au
  rebut ; le client est remboursé ou reçoit un avoir. On ne peut pas rendre plus que ce qui a été vendu.
- **Annulation** (gérant ou administrateur) : seulement pendant la session de caisse de la vente, avec un motif. Le
  stock est réintégré. Une vente terminée n'est jamais modifiée ni effacée : toute correction est une opération
  inverse, tracée.

## 7. Clients, crédits et échéancier

![Clients](images/clients.png)

- **Fiche client** : coordonnées, historique des achats, dette en cours.
- **Enregistrer un remboursement** : le montant s'impute aux ventes et échéances les plus anciennes.
- **Échéancier** : échéances **en retard**, **à venir** et toutes ; le tableau de bord signale les retards.
- **Anonymiser** (administrateur) : sur demande du client, son nom, son téléphone, son adresse et ses notes sont
  effacés définitivement ; ses ventes restent, sans ses données personnelles. C'est refusé tant qu'il a un solde,
  une livraison à faire ou un devis en cours.

## 8. Devis et livraisons

- **Devis** : pour les achats importants (installation solaire, téléviseur, sonorisation). Choisissez les articles dans
  les listes, fixez la date de validité, imprimez-le en PDF. Un devis accepté se **transforme en vente** en un clic ;
  un devis échu expire seul.
- **Livraisons** (module Livraisons activé) : à livrer, livrées, annulées. Marquez une livraison comme faite, imprimez le bon de livraison.

## 9. Produits, caractéristiques et kits

![Produits](images/produits.png)

### Familles, catégories et caractéristiques

Quatre familles : **Téléphonie**, **Électronique et audio**, **Électroménager**, **Énergie solaire**. L'administrateur
ajoute des sous-catégories (**Produits › Catégories et caractéristiques**) et définit pour chacune ses
**caractéristiques techniques** : puissance en Wc, tension en V, intensité en A, capacité en Ah, taille en pouces… Une
caractéristique peut être obligatoire et servir de **filtre** de recherche. Les sous-catégories héritent des
caractéristiques de leur catégorie.

### Liste des produits

Tapez un nom, une marque, un modèle, une référence ou un code-barres dans **Rechercher un produit**, ou choisissez
la **Famille**, puis la **Catégorie** et la sous-catégorie : la liste se réduit à chaque choix.
« Toutes les familles » remet tout le catalogue. La marque, l'état (actifs, archivés), le tri, le stock bas et les
caractéristiques de la catégorie affinent encore la liste.

### Fiche produit

- Nom, marque, modèle, catégorie, description, photo, taxe, seuil d'alerte, durée de **garantie** (0 mois par
  défaut : saisissez-la seulement si l'article est garanti).
- **Type** : téléphone, accessoire, électronique, électroménager, solaire, pièce détachée, service ou kit.
- **Variantes** : couleur, stockage, RAM, état (neuf, reconditionné, occasion), code-barres, référence, prix de vente
  et prix minimum. Chaque variante a son propre stock.
- **Quantité en stock** : à la création d'un produit, saisissez directement le nombre d'articles reçus ; ils entrent
  au magasin (emplacement par défaut) au prix d'achat indiqué, sans passer par le menu Stock. Laissez vide s'il n'y en
  a pas encore. Pour les arrivages suivants, utilisez **Stock › Entrée de marchandise**.
- **Kits** : composants et quantités. La fiche compare le prix du kit à la somme des composants.
- **Supprimer** un produit : icône corbeille au bout de sa ligne dans la liste, ou bouton **Supprimer** de sa fiche,
  puis confirmation. Le produit et ses variantes disparaissent du catalogue, de la caisse et de la recherche ; ses
  ventes et mouvements de stock passés restent dans l'historique. Le filtre « Archivés » le retrouve et **Restaurer**
  le remet en vente.
- **Fenêtres** : un clic à côté d'une fenêtre ouverte (nouveau produit, entrée de stock…) ne la ferme plus, pour ne
  pas perdre la saisie. Fermez-la par **Annuler**, la croix ou **Échap**.

### Importer et exporter

**Produits › Importer** lit un fichier Excel ou CSV. Une colonne facultative **Quantité** met chaque article en stock
au magasin dès l'import. Colonnes : Nom, Marque, Catégorie, Type, Modèle,
Description, Taxe, Seuil d'alerte, Garantie (mois), Poids (kg), Référence, Code-barres, Couleur, Stockage (Go),
RAM (Go), État, Prix de vente, Prix minimum, Prix d'achat, plus une colonne `attr:<code>` par caractéristique. Le plus
simple : **exportez** d'abord le catalogue pour obtenir un modèle. L'import montre l'analyse ligne par ligne avant
confirmation ; il se fait en entier ou pas du tout. Une colonne « Suivi » venant d'un ancien fichier est ignorée : tous
les articles se gèrent par quantité. Les marques absentes sont créées (administrateur).

### Étiquettes

**Étiquettes** produit un PDF de codes-barres (planche A4 ou rouleau), par variante.

## 10. Stock, entrées de marchandise et fournisseurs

![Stock](images/stock.png)

**Stock** a trois onglets : l'**état** par article et par emplacement (alertes colorées), l'**historique des
mouvements** (date, article, quantité, stock après, motif, document, utilisateur) et la **valorisation**
(au coût moyen et au prix de vente, par emplacement et par famille ; réservée à qui voit les prix d'achat).

- **Entrée de marchandise** : choisissez l'emplacement, choisissez les articles dans les listes (ou scannez-les), saisissez quantités et prix d'achat. Aucun IMEI
  ni numéro de série n'est demandé. Un bon `BR-AAAA-NNNNN` est créé ;
  le coût moyen pondéré est recalculé. Avec le module Fournisseurs, vous pouvez en plus choisir le fournisseur
  (facultatif) et saisir un paiement.
- **Sortie** (perte, casse, vol, usage interne) et **ajustement** : motif obligatoire.
- **Transfert** entre emplacements (magasin, dépôt) ; **retour au fournisseur** avec le module Fournisseurs.
- **Emplacements** : créez le dépôt, choisissez l'emplacement par défaut.
- **Fournisseurs** (module Fournisseurs activé) : fiche, historique des entrées, paiements, **reste dû**, retours.

Le stock ne devient jamais négatif : une vente ou une sortie au-delà du stock est refusée.

## 11. Inventaire

![Inventaire](images/inventaire.png)

**L'inventaire est tenu automatiquement.** Chaque entrée de marchandise, vente, retour, perte ou casse met à jour le
stock de l'article : il n'y a rien à compter pour savoir ce qui reste.

**Inventaire** (gérant ou administrateur) affiche, pour la période choisie (aujourd'hui, cette semaine, ce mois-ci,
le mois dernier, cette année) et pour chaque article :

- le **stock au début** de la période ;
- les **entrées** (marchandise reçue, retours de clients) ;
- les articles **vendus** ;
- les **autres sorties** (perte, casse, vol, usage interne, retour au fournisseur) ;
- les **corrections** (ajustements) ;
- le **stock restant**, avec une **alerte** quand il atteint le seuil d'alerte de l'article ;
- sa **valeur** au prix de vente et, pour qui voit les prix d'achat, au coût.

Les totaux et le nombre d'articles en stock bas sont en tête. **PDF**, **Excel** et **CSV** exportent la fiche complète
(par exemple pour l'imprimer en fin de mois). Le même tableau est disponible dans **Rapports › Inventaire
automatique**.

### Contrôle physique (facultatif)

Si vous soupçonnez un vol ou une casse non déclarés, **Inventaire › Contrôle physique** permet de compter les rayons
et de corriger le stock :

1. **Nouvel inventaire** : complet, par marque ou par famille/catégorie, pour un emplacement.
2. **Comptage** : scannez les articles ou saisissez les quantités comptées. Mettez à zéro ce qui n'a pas été trouvé.
3. **Écarts** : stock connu par l'application, stock compté, écart, et sa valeur pour qui voit les coûts.
4. **Validation** (double contrôle possible dans les paramètres) : le stock de chaque article est ajusté à la quantité
   comptée ; ces ajustements apparaissent ensuite en « corrections » dans l'inventaire automatique.
5. **Rapport** PDF et Excel, avec signataires. L'historique des contrôles est conservé.

## 12. Garantie et SAV

Écran disponible quand le module **Garantie et SAV** est activé (Paramètres › Modules). Il ne sert que pour des
appareils suivis par numéro de série ou IMEI, que l'application n'utilise plus par défaut (D93) : la durée de garantie
de chaque produit reste imprimée sur la facture et le bon de garantie.

![Garantie et SAV](images/garantie.png)

- **Recherche par numéro de série ou IMEI** : vente, facture, client, date de fin de garantie et jours restants,
  historique de l'appareil.
- **Ouvrir une réclamation** : la panne décrite ; une alerte s'affiche si l'appareil est hors garantie.
- Étapes : reçue, envoyée au fournisseur, réparée, remplacée ou refusée, puis clôture avec la solution.
- Listes : réclamations en cours, garanties qui expirent dans les 30 jours.

## 13. Tableau de bord et rapports

Le **tableau de bord** montre les ventes du jour, de la semaine et du mois (avec le bénéfice estimé pour qui voit les
marges), les produits en alerte, les échéances en retard, les réclamations en cours, les activités sensibles (pour
l'administrateur), les dernières ventes et les derniers mouvements.

Ces chiffres se **renouvellent tout seuls** : « Aujourd'hui » repart à zéro chaque jour, « Cette semaine » chaque
lundi et « Ce mois-ci » le 1ᵉʳ du mois. L'écran se met à jour toutes les minutes et dès qu'on revient sur la fenêtre.
Les ventes passées ne sont pas perdues : elles restent dans **Rapports** pour n'importe quelle période.

Pour un **vendeur**, le tableau de bord se limite au total et à la liste des **ventes du jour**.

![Rapports](images/rapports.png)

**Rapports** : choisissez le rapport et la période.

- Ventes par jour, mois, vendeur, famille, catégorie, marque ou produit (quantité, ventes TTC, chiffre d'affaires HT,
  coût, marge) ;
- produits les plus et les moins vendus (rotation, couverture en jours) ;
- valorisation du stock ;
- créances clients et dettes fournisseurs ;
- journal des mouvements ;
- caisse (sessions, écarts) ;
- devis et échéances ;
- **inventaire automatique** : stock au début, entrées, ventes, autres sorties et stock restant par article ;
- **activités sensibles** (administrateur) : annulations, baisses de prix inhabituelles, ventes sous le coût, ajustements
  répétés, écarts de caisse.

Chaque rapport s'exporte en **PDF, Excel ou CSV** ; chaque export est inscrit au journal d'audit. Les prix d'achat et
les marges n'apparaissent jamais dans les rapports ni les exports d'un vendeur.

## 14. Utilisateurs et journal d'audit

- **Utilisateurs** (administrateur) : créer un compte (rôle, mot de passe provisoire), le modifier, le désactiver.
  Le dernier administrateur actif ne peut pas être désactivé.
- **Modifier le mot de passe d'un utilisateur** (oubli, départ d'un employé…) : **Utilisateurs › Actions ›
  Modifier le mot de passe**. Saisissez le nouveau mot de passe deux fois. Laissez cochée **« L'obliger à le changer à
  sa prochaine connexion »** pour un mot de passe provisoire, ou décochez-la pour un mot de passe définitif. Si le
  compte était bloqué après trop d'essais, il est débloqué. Le changement est inscrit au journal d'audit.
- **Mon compte** : changer son mot de passe, définir son code PIN de caisse.
- **Journal d'audit** (administrateur) : qui a fait quoi et quand (connexions, ventes, annulations, prix négociés, prix,
  mouvements de stock, exports, paramètres, sauvegardes, mises à jour). Les entrées sont **chaînées** : toute
  modification ou suppression est détectée et signalée au démarrage.

## 15. Paramètres

![Paramètres](images/parametres.png)

| Section                       | Contenu                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------- |
| **Boutique**                  | Nom, adresse, téléphone, e-mail, logo, mentions légales (RCCM, NIF) imprimés sur les documents |
| **Devise, dates et factures** | Devise et symbole (FCFA par défaut), format des dates, préfixe des factures                    |
| **Taux de taxe**              | Taux proposés sur les fiches produits (Exonéré, TVA 18 %…)                                     |
| **Impression**                | Imprimante de tickets réseau (ou simulateur), largeur 58 ou 80 mm, ticket d'essai, étiquettes  |
| **Sécurité et anti-fraude**   | Délai de verrouillage, baisse de prix maximale par rôle, double contrôle, seuils d'alerte      |
| **Sauvegardes**               | Voir [16](#16-sauvegarde-et-restauration)                                                      |
| **Mise à jour**               | Voir [17](#17-mettre-à-jour-lapplication)                                                      |
| **Modules**                   | Fournisseurs, Livraisons, Garantie et SAV : activés ou masqués, données conservées             |
| **Apparence**                 | Thème, taille du texte, langue (propres à l'ordinateur)                                        |

## 16. Sauvegarde et restauration

![Sauvegardes](images/sauvegardes.png)

- **Sauvegarde automatique** : **une par jour, sans rien à faire et sans mot de passe** (vérifiée au démarrage puis
  toutes les heures), les 7 dernières gardées (réglable), dans `donnees\sauvegardes\auto`. Chaque sauvegarde est
  chiffrée : personne ne peut la lire sans cet ordinateur ou sans la clé de récupération.
- **Mot de passe des sauvegardes** (facultatif) : si vous en définissez un, les sauvegardes suivantes se restaurent
  avec ce mot de passe sur n'importe quel ordinateur. Notez-le alors avec la clé de récupération.
- **Sauvegarder maintenant** : choisissez une clé USB ou un disque externe. Un rappel s'affiche si aucune copie
  externe n'a été faite depuis plusieurs jours.
- **Règle 3-2-1** conseillée : 3 copies, sur 2 supports différents, dont 1 hors de la boutique (une clé USB emportée
  le soir, par exemple).
- **Restaurer** : choisissez le fichier `.bgsauv` et saisissez votre mot de passe de connexion. Une sauvegarde de cet
  ordinateur ne demande rien d'autre ; une sauvegarde venue d'une autre installation demande la **clé de
  récupération** (ou son mot de passe, si elle en a un). Le fichier est entièrement vérifié avant de toucher à la base actuelle ; une copie de sécurité de la base actuelle est
  faite d'abord, et la base remplacée est mise de côté (jamais effacée). Reconnectez-vous ensuite avec les comptes de
  la sauvegarde.

Une copie de la base est aussi faite automatiquement avant chaque mise à jour de sa structure.

## 17. Mettre à jour l'application

![Mise à jour](images/mise-a-jour.png)

Votre prestataire vous remet le programme d'installation de la nouvelle version, par exemple sur une clé USB.

1. Terminez les ventes en cours.
2. **Paramètres › Mise à jour › Choisir le programme d'installation**, puis choisissez le fichier sur la clé.
3. L'application vérifie le fichier : qu'il s'agit bien de Bouba Store, que la version est plus récente, et sa
   **signature**. Une fois l'application installée par un setup signé, seul un fichier signé par le même éditeur est
   accepté. Un fichier non signé n'est proposé que si l'application elle-même ne l'est pas, et après votre
   confirmation explicite. Une signature invalide est toujours refusée.
4. Saisissez votre mot de passe et cliquez sur **Installer la mise à jour**. Une sauvegarde chiffrée de la base est
   faite, puis l'application se ferme et l'assistant
   d'installation s'ouvre. Vos données sont conservées.

Vous pouvez aussi simplement lancer le nouveau setup.exe, application fermée.

**Revenir à la version précédente** : désinstallez l'application, lancez le programme d'installation de la version
précédente, puis, si la nouvelle version avait modifié la base, restaurez la sauvegarde « avant mise à jour ».

## 18. En cas de problème

| Situation                                               | Que faire                                                                                                                                                              |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| « La base de données est endommagée »                   | Restaurez la dernière sauvegarde depuis cet écran. La base endommagée est mise de côté, pas effacée.                                                                   |
| « Base verrouillée » (Windows réinstallé, autre compte) | Saisissez la clé de récupération.                                                                                                                                      |
| Mot de passe administrateur oublié                      | Écran de connexion › Récupérer le compte administrateur, avec la clé de récupération.                                                                                  |
| Ordinateur **volé, en panne ou infecté**                | Sur un nouveau poste : installez l'application, choisissez **Restaurer une sauvegarde**, prenez la copie externe la plus récente. Changez ensuite les mots de passe.   |
| « Journal d'audit altéré » au démarrage                 | Quelqu'un a modifié la base hors de l'application. Prévenez votre prestataire ; consultez le journal.                                                                  |
| Imprimante de tickets muette                            | Paramètres › Impression : vérifiez l'adresse, imprimez un ticket d'essai.                                                                                              |
| Le lecteur de codes-barres n'ajoute rien                | Vérifiez que le curseur est dans le champ **Rechercher un article ou scanner un code-barres** de la caisse ; le lecteur doit être en mode clavier et finir par Entrée. |

Les journaux techniques (sans aucune donnée sensible) sont dans `%APPDATA%\Bouba Store\logs` : votre prestataire
peut vous les demander.

## 19. Raccourcis clavier

| Touche     | Action                                            |
| ---------- | ------------------------------------------------- |
| **F2**     | Nouvelle vente (ou retour au champ de scan)       |
| **F4**     | Encaisser                                         |
| **F8**     | Mettre le panier en attente                       |
| **Échap**  | Annuler / fermer la fenêtre                       |
| **Entrée** | Ajouter l'article scanné ou choisi dans la liste  |
| **Ctrl+K** | Recherche globale                                 |
| **Ctrl+L** | Verrouiller la session                            |
| **Tab**    | Passer au champ suivant (tout se fait au clavier) |
