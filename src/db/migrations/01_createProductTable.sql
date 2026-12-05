CREATE TABLE product(
    product_id UUID DEFAULT GEN_RANDOM_UUID() PRIMARY KEY,
    name VARCHAR(50) NOT NULL CHECK (LENGTH(name)>3),
    price DECIMAL(10,2) NOT NULL CHECK(price>0),
    quantity INT NOT NULL DEFAULT 0,
    category VARCHAR(20) DEFAULT 'Others' CHECK (category IN ('Cake','Bread','Pastry','Others'))
);