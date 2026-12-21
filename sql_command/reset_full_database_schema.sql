-- === Recreate Full Database Schema with 5-digit oder id ===

-- ⚠️ WARNING: This script will delete all existing data and recreate the schema.
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS messages CASCADE;

-- === 1️⃣ Products Table ===
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0
);

-- === 2️⃣ Orders Table (with 5-digit order_id) ===
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  order_id INTEGER UNIQUE NOT NULL,
  buyer_name TEXT NOT NULL,
  buyer_phone TEXT NOT NULL,
  buyer_line TEXT NOT NULL,
  soap_box_count INTEGER NOT NULL DEFAULT 0,
  delivery_method TEXT,          
  pickup_time TEXT,              
  receiver_name TEXT,           
  receiver_phone TEXT,           
  receiver_address TEXT,         
  created_at TIMESTAMP DEFAULT NOW()
);

-- === 3️⃣ Order Items Table ===
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(order_id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL
);

-- === 4️⃣ Initialize order_id sequence starting from 10000 ===
-- This sequence will help generate next order_id values manually if needed.
DROP SEQUENCE IF EXISTS order_id_seq CASCADE;

CREATE SEQUENCE order_id_seq START 10000;


INSERT INTO products (id, name, price, stock) VALUES
  (3, '鎏金彎角福羊 25cm', 299, 20),
  (4, '圍巾福字羊 25cm', 299, 21),
  (5, '錦繡雅吉羊 25cm(藍)', 350, 5),
  (6, '錦繡雅吉羊 25cm(橘)', 350, 5),
  (7, '錦繡雅吉羊 25cm(紅)', 350, 5),
  (8, '錦繡雅吉羊 20cm(藍)', 320, 10),
  (9, '錦繡雅吉羊 20cm(橘)', 320, 10),
  (10, '錦繡雅吉羊 20cm(紅)', 320, 10),
  (11, '紅色羊羊得億 30cm', 399, 5),
  (12, '胡迪鑰匙圈', 100, 20),
  (13, '蛋頭先生鑰匙圈', 100, 20),
  (14, '巴斯光年鑰匙圈', 100, 20),
  (15, '翠絲鑰匙圈', 100, 20),
  (16, '三眼怪鑰匙圈', 100, 20),
  (17, '草莓熊鑰匙圈', 100, 40),
  (18, '草莓小熊鑰匙圈', 100, 20),
  (19, '小熊維尼吐司鑰匙圈', 100, 20),
  (20, '小熊維尼奶茶鑰匙圈', 100, 20),
  (21, '小熊維尼漢堡鑰匙圈', 100, 20),
  (22, '綿羊小夜燈', 150, 10),
  (23, '毛怪(蘇利文)', 150, 10),
  (24, '派大星', 150, 10),
  (25, '海綿寶寶', 150, 10),
  (26, '史迪奇(粉)', 150, 10),
  (27, '史迪奇(藍)', 150, 10),
  (28, '美樂蒂積木', 100, 10),
  (29, '大耳狗積木', 100, 10),
  (30, '布丁狗積木', 100, 10),
  (31, '小小兵公仔鑰匙扣盲盒', 50, 72),
  (32, '小小兵街景積木 4 合 1', 168, 10),
  (33, '小沙彌積木', 99, 20),
  (34, '觀世音積木 No.6071', 149, 20),
  (35, '如來佛積木 No.6072', 149, 20),
  (36, '紫菜酥(椒鹽)', 180, 100),
  (37, '紫菜酥(芥末)', 180, 100),
  (38, '紫菜酥(香辣)', 180, 100),
  (39, '紫菜酥(孜然)', 220, 100),
  (40, '紫菜酥(梅子)', 220, 100),
  (41, '紫菜酥(七味)', 220, 100),
  (42, '原味麥片餅乾', 120, 50),
  (43, '巧克力燕麥餅乾', 150, 50),
  (44, '杏仁堅果瓦片', 220, 50);

CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  lineid TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);