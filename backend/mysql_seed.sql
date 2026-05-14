USE retail_nova;

INSERT INTO zones (id, name, x, y, density, trend, type) VALUES
('entrance', 'Entrance', 6, 82, 42, 6, 'gateway'),
('fresh', 'Fresh Produce', 24, 62, 63, 11, 'grocery'),
('bakery', 'Bakery', 18, 28, 38, 4, 'grocery'),
('dairy', 'Dairy', 48, 31, 57, 8, 'cold'),
('snacks', 'Snacks', 69, 40, 74, 12, 'grocery'),
('pharmacy', 'Pharmacy', 46, 72, 30, 2, 'service'),
('electronics', 'Electronics', 83, 23, 45, 7, 'mall'),
('checkout', 'Checkout', 82, 78, 86, 15, 'queue');

INSERT INTO zone_edges (from_zone_id, to_zone_id) VALUES
('entrance', 'fresh'), ('fresh', 'entrance'),
('entrance', 'checkout'), ('checkout', 'entrance'),
('fresh', 'bakery'), ('bakery', 'fresh'),
('fresh', 'dairy'), ('dairy', 'fresh'),
('bakery', 'dairy'), ('dairy', 'bakery'),
('dairy', 'snacks'), ('snacks', 'dairy'),
('dairy', 'pharmacy'), ('pharmacy', 'dairy'),
('snacks', 'electronics'), ('electronics', 'snacks'),
('snacks', 'checkout'), ('checkout', 'snacks'),
('pharmacy', 'checkout'), ('checkout', 'pharmacy'),
('electronics', 'checkout'), ('checkout', 'electronics');

INSERT INTO shelves (id, zone_id, name, category, stock, capacity, gap_percent, velocity, last_scan) VALUES
('S-101', 'fresh', 'Leafy Greens', 'Produce', 22, 80, 72, 18, '2 min ago'),
('S-118', 'dairy', 'Milk and Yogurt', 'Dairy', 39, 120, 61, 24, '4 min ago'),
('S-204', 'snacks', 'Chips Wall', 'Snacks', 144, 180, 21, 9, '1 min ago'),
('S-321', 'electronics', 'Headphones', 'Electronics', 17, 48, 65, 5, '7 min ago'),
('S-404', 'pharmacy', 'Cold Relief', 'Health', 51, 72, 29, 7, '5 min ago');

INSERT INTO products (sku, name, zone_id, shelf_id, aisle) VALUES
('P-1001', 'Organic Spinach', 'fresh', 'S-101', 'A1'),
('P-1002', 'Greek Yogurt', 'dairy', 'S-118', 'C2'),
('P-1003', 'Nacho Chips', 'snacks', 'S-204', 'D4'),
('P-1004', 'Wireless Headphones', 'electronics', 'S-321', 'F1'),
('P-1005', 'Cough Syrup', 'pharmacy', 'S-404', 'P2'),
('P-1006', 'Sourdough Bread', 'bakery', 'B-011', 'B1');

INSERT INTO users (role, email, password_hash) VALUES
('customer', 'customer@retailnova.in', 'demo-hash-Customer@123'),
('staff', 'staff@retailnova.in', 'demo-hash-Staff@123'),
('manager', 'manager@retailnova.in', 'demo-hash-Manager@123'),
('owner', 'owner@retailnova.in', 'demo-hash-Owner@123');
