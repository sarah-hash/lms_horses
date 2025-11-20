-- Créer les tables pour le CRUD avec relations
CREATE TABLE IF NOT EXISTS products (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  base_price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS models (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price_multiplier DECIMAL(5, 2) DEFAULT 1.0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dimensions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  model_id BIGINT NOT NULL REFERENCES models(id) ON DELETE CASCADE,
  label VARCHAR(100) NOT NULL,
  width DECIMAL(8, 2),
  length DECIMAL(8, 2),
  height DECIMAL(8, 2),
  price_multiplier DECIMAL(5, 2) DEFAULT 1.0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insérer des données de test
INSERT INTO products (name, description, base_price, image_url) VALUES
('Abri Simple', 'Abri basique pour chevaux', 2500, '/horse-shelter.jpg'),
('Écurie 3 Boxes', 'Écurie complète 3 boxes avec aménagements', 8500, '/horse-stable-3-boxes.jpg'),
('Arène Couverte', 'Arène couverte pour entraînement', 15000, '/horse-arena-covered.jpg');

-- Modèles pour Abri Simple
INSERT INTO models (product_id, name, description, price_multiplier) VALUES
(1, 'Modèle Standard', 'Structure basique', 1.0),
(1, 'Modèle Renforcé', 'Structure renforcée', 1.2);

-- Modèles pour Écurie 3 Boxes
INSERT INTO models (product_id, name, description, price_multiplier) VALUES
(2, 'Écurie Classique', 'Aménagements standard', 1.0),
(2, 'Écurie Premium', 'Aménagements premium', 1.5);

-- Modèles pour Arène Couverte
INSERT INTO models (product_id, name, description, price_multiplier) VALUES
(3, 'Arène Standard', 'Structure classique', 1.0),
(3, 'Arène Premium', 'Structure renforcée avec options', 1.3);

-- Dimensions pour les modèles
INSERT INTO dimensions (model_id, label, width, length, height, price_multiplier) VALUES
(1, '6x6m', 6, 6, 2.5, 1.0),
(1, '8x8m', 8, 8, 2.5, 1.3),
(1, '10x10m', 10, 10, 2.5, 1.6),
(2, '6x8m', 6, 8, 2.5, 1.1),
(2, '8x10m', 8, 10, 2.5, 1.4),
(3, '9x12m', 9, 12, 3.0, 1.0),
(3, '12x15m', 12, 15, 3.0, 1.4),
(4, '10x14m', 10, 14, 3.0, 1.2),
(4, '15x18m', 15, 18, 3.0, 1.6),
(5, '20x40m', 20, 40, 4.0, 1.0),
(5, '25x50m', 25, 50, 4.0, 1.5),
(6, '20x40m', 20, 40, 4.0, 1.1),
(6, '30x60m', 30, 60, 4.5, 1.8);

-- Active RLS (Row Level Security)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE models ENABLE ROW LEVEL SECURITY;
ALTER TABLE dimensions ENABLE ROW LEVEL SECURITY;

-- Créer les politiques RLS
CREATE POLICY "Allow public read" ON products FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON models FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON dimensions FOR SELECT USING (true);
