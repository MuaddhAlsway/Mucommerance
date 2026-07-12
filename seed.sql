-- Seed data for MU Commerce D1 database
-- Run with: npx wrangler d1 execute mu-commerce-db --file=seed.sql --remote

INSERT OR IGNORE INTO products (id,name,price,originalPrice,image,category,gender,isNew,isBestseller,isTrending,rating,reviews,colors,sizes,description,material) VALUES
(1,'Structured Linen Blazer',485,NULL,'https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format','Blazers','Women',1,0,1,4.8,127,'["#111111","#D4C5B0","#8B7355"]','["XS","S","M","L","XL"]','A modern take on the classic blazer, crafted from premium European linen with a relaxed yet structured silhouette.','100% European Linen'),
(2,'Cashmere Ribbed Turtleneck',320,NULL,'https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?w=600&h=800&fit=crop&auto=format','Knitwear','Women',0,1,0,4.9,89,'["#F5F3F0","#111111","#C4A882"]','["XS","S","M","L","XL"]','Luxuriously soft Grade-A Mongolian cashmere in a timeless ribbed construction.','100% Grade-A Mongolian Cashmere'),
(3,'Wide-Leg Wool Trousers',275,395,'https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format','Trousers','Women',0,1,0,4.7,54,'["#111111","#6B6B6B","#D4C5B0"]','["XS","S","M","L","XL"]','Impeccably tailored wide-leg trousers in a premium Italian wool blend.','72% Wool, 28% Polyester'),
(4,'Silk Slip Midi Dress',595,NULL,'https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format','Dresses','Women',1,0,1,4.9,203,'["#8B0000","#111111","#F5F3F0"]','["XS","S","M","L"]','Fluid 100% mulberry silk charmeuse with an adjustable spaghetti-strap silhouette.','100% Mulberry Silk'),
(5,'Vegetable-Tanned Leather Tote',445,NULL,'https://images.unsplash.com/photo-1589363463135-e811e08d8ace?w=600&h=800&fit=crop&auto=format','Bags','Unisex',1,0,0,4.6,312,'["#D4C5B0","#111111","#8B7355"]','["One Size"]','Handcrafted from full-grain Italian vegetable-tanned leather that develops a rich patina over time.','Full-Grain Italian Leather'),
(6,'Leather Chelsea Boots',720,NULL,'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format','Footwear','Unisex',1,0,1,4.8,176,'["#111111","#8B7355"]','["36","37","38","39","40","41","42","43"]','Handcrafted in Portugal from premium calfskin leather.','Premium Calfskin Leather, Leather Sole'),
(7,'Gold Minimalist Watch',890,NULL,'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?w=600&h=800&fit=crop&auto=format','Watches','Unisex',0,1,0,4.9,98,'["#D4AF37","#C0C0C0"]','["36mm","40mm"]','Swiss-movement automatic timepiece with a 36-hour power reserve.','316L Stainless Steel, Sapphire Crystal'),
(8,'Tortoise Frame Sunglasses',195,265,'https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format','Eyewear','Unisex',0,0,0,4.5,67,'["#8B6914","#111111"]','["One Size"]','Handcrafted Italian acetate frames with premium CR-39 polarized lenses.','Italian Acetate, CR-39 Polarized Lenses');

INSERT OR IGNORE INTO categories (name,count,image,alt) VALUES
('Women',284,'https://images.unsplash.com/photo-1659522761084-79196b64abe4?w=600&h=800&fit=crop&auto=format','Elegant woman in white dress'),
('Men',196,'https://images.unsplash.com/photo-1603189343302-e603f7add05a?w=600&h=800&fit=crop&auto=format','Man in tailored black suit'),
('New Arrivals',48,'https://images.unsplash.com/photo-1629511565591-a1d494ad6c58?w=600&h=800&fit=crop&auto=format','Fashion editorial woman in blazer'),
('Accessories',127,'https://images.unsplash.com/photo-1537832816519-689ad163238b?w=600&h=800&fit=crop&auto=format','Luxury fashion accessories'),
('Footwear',89,'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=600&h=800&fit=crop&auto=format','Premium leather boots'),
('Collections',12,'https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?w=600&h=800&fit=crop&auto=format','Fashion collection editorial');

INSERT OR IGNORE INTO reviews (id,name,location,rating,date,text,product,verified,avatar) VALUES
(1,'Isabelle M.','Paris, France',5,'March 2026','The Structured Linen Blazer is absolutely impeccable.','Structured Linen Blazer',1,'IM'),
(2,'Camille A.','New York, USA',5,'February 2026','I was hesitant to spend this much on a turtleneck, but the cashmere quality is genuinely remarkable.','Cashmere Ribbed Turtleneck',1,'CA'),
(3,'Marcus T.','London, UK',5,'January 2026','MU-Commerce has become my go-to for investment pieces.','Vegetable-Tanned Leather Tote',1,'MT');

INSERT OR IGNORE INTO deals (id,title,description,active,createdAt) VALUES
(1,'Summer launch bonus','Get 10% off selected new arrivals for a limited time.',1,'2026-06-01T08:00:00.000Z');
