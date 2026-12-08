// Menu data for The Leaf - Cafe and Brew
    const MENU_ITEMS = [
      // 1. Hand-Crafted Sandwiches & Artisanal Paninis (9)
      { id: 'sw1', name: 'Classic Coleslaw & Cheese Sandwich', cat: 'sandwiches', sub: 'Hand-Crafted Sandwiches', price: 159, vegan: false, bestseller: false, desc: 'A refreshing, un-grilled sandwich featuring crisp shredded cabbage and carrots folded into a rich, creamy mayo dressing with a layer of cheese.' },
      { id: 'sw2', name: 'Creamy Spinach & Corn Sandwich', cat: 'sandwiches', sub: 'Hand-Crafted Sandwiches', price: 189, vegan: false, bestseller: true, desc: 'A comforting, rich blend of sweet golden corn, vibrant fresh spinach, and velvety melted cheese, grilled hot to perfection.' },
      { id: 'sw3', name: 'Peppy Paneer Sandwich', cat: 'sandwiches', sub: 'Hand-Crafted Sandwiches', price: 219, vegan: false, bestseller: false, desc: 'A vibrant, zesty bite loaded with spiced paneer, crisp bell peppers and a bold, tangy dressing, pressed and grilled until golden.' },
      { id: 'sw4', name: 'Paneer Tikka Grilled Sandwich', cat: 'sandwiches', sub: 'Hand-Crafted Sandwiches', price: 219, vegan: false, bestseller: true, desc: 'A savory stack loaded with tandoor-spiced paneer chunks, crisp bell peppers, laccha onions and a zesty house dressing.' },
      { id: 'sw5', name: 'Signature Club Sandwich By The Leaf', cat: 'sandwiches', sub: 'Hand-Crafted Sandwiches', price: 249, vegan: false, bestseller: true, desc: 'A towering triple-layered masterpiece piled high with fresh garden vegetables, creamy slaw and thick melted cheese.' },
      { id: 'pn1', name: 'Fiery Peri-Peri Paneer Panini', cat: 'sandwiches', sub: 'Artisanal Paninis', price: 249, vegan: false, bestseller: true, desc: 'A deeply satisfying crunch packed with peri-peri marinated paneer cubes, crisp red onions and a layer of molten cheese.' },
      { id: 'pn2', name: 'The Greek Garden Panini', cat: 'sandwiches', sub: 'Artisanal Paninis', price: 239, vegan: false, bestseller: false, desc: 'Crisp bell peppers, red onions, black olives, and savory crumbled feta cheese bound together with a light herb spread.' },
      { id: 'pn3', name: 'The Caprese Melt Panini', cat: 'sandwiches', sub: 'Artisanal Paninis', price: 239, vegan: false, bestseller: true, desc: 'A timeless, elegant classic featuring beautifully melted mozzarella, juicy tomatoes, basil pesto and a sweet balsamic glaze.' },
      { id: 'pn4', name: 'Mint Mayo & Charred Veg Panini', cat: 'sandwiches', sub: 'Artisanal Paninis', price: 229, vegan: false, bestseller: false, desc: 'A rustic bite featuring fire-roasted bell peppers, zucchini and onions, bound together by a lush spread of our cooling mint mayo.' },

      // 2. Hand-Crafted Pizzas (9)
      { id: 'pz1', name: 'Veg Extravaganza Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 329, vegan: false, bestseller: true, desc: 'The ultimate loaded pie, piled high with a colorful, hearty medley of fresh vegetables, black olives, spicy jalapenos and savory cheese (11" at ₹429).' },
      { id: 'pz2', name: 'Four Seasons Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 329, vegan: false, bestseller: false, desc: 'A dynamic harmony of diverse flavors, sectioned beautifully with a vibrant assortment of fresh vegetables and premium toppings (11" at ₹429).' },
      { id: 'pz3', name: 'Paneer Tikka Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 329, vegan: false, bestseller: true, desc: 'A bold, satisfying fusion of classic Italian baking and smoky, tandoor-spiced paneer chunks with crisp bell peppers (11" at ₹429).' },
      { id: 'pz4', name: 'Al Funghi Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 319, vegan: false, bestseller: false, desc: 'An earthy, gourmet creation highlighting perfectly roasted premium mushrooms over a rich bed of melting mozzarella (11" at ₹419).' },
      { id: 'pz5', name: 'Peri-Peri Paneer Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 329, vegan: false, bestseller: true, desc: 'A zesty, fiery delight featuring soft cubes of fresh paneer tossed in a bold house-made peri-peri blend over mozzarella and tangy tomato base (11" at ₹429).' },
      { id: 'pz6', name: 'Corn & Cheese Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 289, vegan: false, bestseller: false, desc: 'A comforting, universally loved sweet and savory delight, loaded with golden sweet corn and rich, melted cheese (11" at ₹389).' },
      { id: 'pz7', name: 'Quattro Formaggi (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 329, vegan: false, bestseller: true, desc: 'A deeply luxurious, intensely rich melt of four distinct, premium cheeses. An absolute dream for the true cheese lover (11" at ₹429).' },
      { id: 'pz8', name: 'Queen Margherita (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 269, vegan: false, bestseller: true, desc: 'The timeless Italian classic featuring our signature vibrant tomato base, fresh basil and beautifully bubbling mozzarella (11" at ₹369).' },
      { id: 'pz9', name: 'Farmhouse Pizza (9" / 11")', cat: 'pizzas', sub: 'Hand-Crafted Pizzas', price: 329, vegan: false, bestseller: false, desc: 'A rustic, crunchy medley of crisp capsicum, onions, mushrooms, tomatoes, baby corn and black olives (11" at ₹429).' },

      // 3. Pastas, Mac & Cheese & Cafe Kitchen (12)
      { id: 'kt1', name: 'Classic Mac & Cheese', cat: 'kitchen', sub: 'Oven-Baked Specialties', price: 359, vegan: false, bestseller: true, desc: 'Decadent, bubbling oven-baked macaroni and cheese served with toasted garlic bread.' },
      { id: 'kt2', name: 'Spiced Mac & Cheese by The Leaf', cat: 'kitchen', sub: 'Oven-Baked Specialties', price: 399, vegan: false, bestseller: true, desc: 'Our house specialty baked mac & cheese elevated with aromatic herbs and a gentle chili kick.' },
      { id: 'kt3', name: 'Makhni Mac & Cheese', cat: 'kitchen', sub: 'Oven-Baked Specialties', price: 379, vegan: false, bestseller: false, desc: 'Velvety makhni gravy folded into molten cheese and baked pasta.' },
      { id: 'kt4', name: 'Alfredo Sauce Pasta', cat: 'kitchen', sub: 'Artisanal Pastas', price: 299, vegan: false, bestseller: true, desc: 'Silky white cream, garlic, and parmesan pasta finished with Italian herbs.' },
      { id: 'kt5', name: 'Spaghetti Aglio e Olio', cat: 'kitchen', sub: 'Artisanal Pastas', price: 329, vegan: true, bestseller: true, desc: 'Classic olive oil, roasted garlic, cherry tomatoes, olives, and fresh herbs.' },
      { id: 'kt6', name: 'Basil Pesto Pasta', cat: 'kitchen', sub: 'Artisanal Pastas', price: 349, vegan: false, bestseller: false, desc: 'Freshly ground basil pesto and cream tossed with pasta and cherry tomatoes.' },
      { id: 'kt7', name: 'Arrabbiata Pasta', cat: 'kitchen', sub: 'Artisanal Pastas', price: 299, vegan: true, bestseller: false, desc: 'Zesty tomato sauce simmered with garlic, chili flakes, and fresh basil.' },
      { id: 'kt8', name: 'Oven-Baked Paneer Lasagna', cat: 'kitchen', sub: 'Oven-Baked Specialties', price: 379, vegan: false, bestseller: false, desc: 'Layered pasta sheets baked with spiced paneer, rich sauce, and bubbling mozzarella.' },
      { id: 'kt9', name: 'Golden Cheese Balls / Poppers', cat: 'kitchen', sub: 'Cafe Bites & Shareables', price: 219, vegan: false, bestseller: true, desc: 'Crispy golden bite-sized cheese poppers served hot with house dip.' },
      { id: 'kt10', name: 'Cheese Garlic Bread', cat: 'kitchen', sub: 'Artisanal Garlic Breads', price: 209, vegan: false, bestseller: true, desc: 'Hearth-baked garlic bread topped with a generous pull of melted mozzarella.' },
      { id: 'kt11', name: 'Tomato Garlic Bruschetta', cat: 'kitchen', sub: 'Bruschetta & Shareables', price: 229, vegan: true, bestseller: false, desc: 'Crisp toasted baguette slices topped with marinated vine tomatoes, basil, and garlic.' },
      { id: 'kt12', name: 'Ultimate Loaded Nachos', cat: 'kitchen', sub: 'Cafe Bites & Shareables', price: 269, vegan: false, bestseller: false, desc: 'Crunchy tortilla chips layered with warm queso, beans, jalapenos, and fresh salsa.' },

      // 4. Artisanal Coffee & Espresso (16)
      { id: 'cf1', name: 'Espresso Shot', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 99, vegan: true, bestseller: false, desc: 'A concentrated, single-origin shot, perfectly extracted to showcase the true flavour profile of the bean.' },
      { id: 'cf2', name: 'Doppio Espresso (Double Shot)', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 129, vegan: true, bestseller: false, desc: 'A double volume of our signature espresso, richer, stronger, and more intense.' },
      { id: 'cf3', name: 'Americano', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 149, vegan: true, bestseller: true, desc: 'Espresso lengthened with hot water, yielding a light layer of crema and a smooth, full-bodied black coffee.' },
      { id: 'cf4', name: 'Long Black', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 149, vegan: true, bestseller: false, desc: 'Hot water is poured first, followed by a double shot of espresso, maintaining the integrity and thickness of the crema.' },
      { id: 'cf5', name: 'Cappuccino', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 169, vegan: false, bestseller: true, desc: 'Espresso and steamed milk topped with a thick, luxurious layer of airy milk foam and a dusting of cocoa.' },
      { id: 'cf6', name: 'Cafe Latte', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 169, vegan: false, bestseller: true, desc: 'A smooth, milky classic: rich espresso blended with steamed milk and topped with a thin layer of foam.' },
      { id: 'cf7', name: 'Flat White', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 159, vegan: false, bestseller: false, desc: 'Double espresso shot perfectly integrated with velvety, steamed milk, featuring a thin, uniform layer of microfoam.' },
      { id: 'cf8', name: 'Macchiato', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 159, vegan: false, bestseller: false, desc: 'Espresso stained with a dollop of milk foam, a strong, short drink emphasising the coffee flavour.' },
      { id: 'cf9', name: 'Piccolo Latte', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 159, vegan: false, bestseller: false, desc: 'A small, intense latte served in a glass, offering a highly concentrated espresso-to-milk ratio.' },
      { id: 'cf10', name: 'Mocha', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 179, vegan: false, bestseller: true, desc: 'Decadent dark chocolate and espresso, steamed together with milk and finished with a dusting of cocoa.' },
      { id: 'cf11', name: 'Hot Chocolate Classic', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 219, vegan: false, bestseller: true, desc: 'A rich, comforting blend of high-quality cocoa powder and steamed milk, the ultimate cosy beverage.' },
      { id: 'cf12', name: 'Espresso Tonic Water', cat: 'espresso', sub: 'Artisanal Coffee & Espresso', price: 229, vegan: true, bestseller: false, desc: 'Rich double shot of espresso layered over crisp chilled tonic water.' },
      { id: 'cf13', name: 'Pour Over V60', cat: 'espresso', sub: 'Artisanal Manual Brew', price: 189, vegan: true, bestseller: true, desc: 'Hand-poured V60 filter brew highlighting delicate single-origin aromatics.' },
      { id: 'cf14', name: 'French Press Manual Brew', cat: 'espresso', sub: 'Artisanal Manual Brew', price: 189, vegan: true, bestseller: false, desc: 'Full-bodied immersion manual brew steeped fresh at your table.' },
      { id: 'cf15', name: 'AeroPress Manual Brew', cat: 'espresso', sub: 'Artisanal Manual Brew', price: 189, vegan: true, bestseller: false, desc: 'Pressure-extracted manual brew with a clean, velvety mouthfeel.' },
      { id: 'cf16', name: 'Chemex Manual Brew', cat: 'espresso', sub: 'Artisanal Manual Brew', price: 189, vegan: true, bestseller: false, desc: 'Crisp, ultra-clean glass carafe pour-over brew.' },

      // 5. Signature Coffee Creations (18)
      { id: 'sg1', name: 'Strawberry Espresso Tonic', cat: 'signatures', sub: 'Signature Coffee Creations', price: 239, vegan: true, bestseller: true, desc: 'Fresh strawberry puree and a shot of espresso layered over chilled tonic water, creating a sweet, acidic, and bubbly refreshment (Hot/Cold).' },
      { id: 'sg2', name: 'Salted Honey Cinnamon Latte', cat: 'signatures', sub: 'Signature Coffee Creations', price: 219, vegan: false, bestseller: true, desc: 'A creamy latte flavoured with natural honey, warm cinnamon, and a delicate pinch of sea salt to enhance the flavour (Hot/Cold).' },
      { id: 'sg3', name: 'Tiramisu Iced Coffee', cat: 'signatures', sub: 'Signature Coffee Creations', price: 249, vegan: false, bestseller: true, desc: 'Iced latte infused with the flavours of creamy mascarpone, coffee essence, and cocoa, topped with cocoa dust (Cold).' },
      { id: 'sg4', name: 'Nutella Iced Latte', cat: 'signatures', sub: 'Signature Coffee Creations', price: 239, vegan: false, bestseller: true, desc: 'Rich Nutella chocolate hazelnut spread blended with espresso and cold milk, served over ice (Cold).' },
      { id: 'sg5', name: 'Cinnamon Iced Mocha', cat: 'signatures', sub: 'Signature Coffee Creations', price: 229, vegan: false, bestseller: false, desc: 'Classic iced mocha elevated with a warm, comforting swirl of spiced cinnamon syrup (Cold).' },
      { id: 'sg6', name: 'Caramel Whipped Coffee', cat: 'signatures', sub: 'Signature Coffee Creations', price: 229, vegan: false, bestseller: false, desc: 'Rich espresso blended with caramel, milk and topped with a luxurious, dense layer of whipped cream (Hot/Cold).' },
      { id: 'sg7', name: 'Muddled Mint Iced Americano', cat: 'signatures', sub: 'Signature Coffee Creations', price: 189, vegan: true, bestseller: false, desc: 'Cold Americano shaken with fresh muddled mint leaves and a hint of lime, offering an invigorating twist (Cold).' },
      { id: 'sg8', name: 'Cinnamon Cappuccino', cat: 'signatures', sub: 'Signature Coffee Creations', price: 199, vegan: false, bestseller: false, desc: 'Our classic cappuccino dusted generously with aromatic cinnamon, perfect for a cosy warm spice note (Hot).' },
      { id: 'sg9', name: 'Vietnamese Iced Coffee (Ca Phe Sua Da)', cat: 'signatures', sub: 'Signature Coffee Creations', price: 219, vegan: false, bestseller: true, desc: 'Strong, slow-drip dark roast coffee mixed with sweet condensed milk and served over ice for an intense blend of sweetness and strength (Cold).' },
      { id: 'sg10', name: 'Blue Latte', cat: 'signatures', sub: 'Signature Coffee Creations', price: 209, vegan: false, bestseller: false, desc: 'An eye-catching latte made with espresso and milk infused with a natural blue butterfly pea flower concentrate (Hot/Cold).' },
      { id: 'sg11', name: 'Strawberry Iced Latte', cat: 'signatures', sub: 'Signature Coffee Creations', price: 209, vegan: false, bestseller: false, desc: 'A beautiful layered drink featuring fresh strawberry puree, cold milk, and a shot of espresso (Cold).' },
      { id: 'sg12', name: 'Greek Frappe', cat: 'signatures', sub: 'Signature Coffee Creations', price: 219, vegan: true, bestseller: false, desc: 'Traditional Greek iced coffee: instant coffee, sugar, and water shaken until frothy, served over ice (Cold).' },
      { id: 'sg13', name: 'Pumpkin Spiced Latte', cat: 'signatures', sub: 'Signature Hot Creations', price: 249, vegan: false, bestseller: true, desc: 'Signature autumn spiced pumpkin latte steamed with rich espresso and velvety microfoam.' },
      { id: 'sg14', name: 'Boozy Latte (Non-Alcoholic Bourbon)', cat: 'signatures', sub: 'Signature Hot Creations', price: 249, vegan: false, bestseller: true, desc: 'Espresso and steamed milk infused with warm, oak-aged non-alcoholic bourbon notes.' },
      { id: 'sg15', name: 'The Chai Latte', cat: 'signatures', sub: 'Signature Hot Creations', price: 239, vegan: false, bestseller: false, desc: 'Aromatic Indian chai spices steamed together with espresso and creamy milk.' },
      { id: 'sg16', name: 'Hazelnut Mocha', cat: 'signatures', sub: 'Signature Hot Creations', price: 239, vegan: false, bestseller: true, desc: 'Toasted hazelnut, dark cocoa, and espresso steamed with milk.' },
      { id: 'sg17', name: 'Midnight Winter Cappuccino', cat: 'signatures', sub: 'Signature Hot Creations', price: 229, vegan: false, bestseller: false, desc: 'Bold dark-roast cappuccino with warming winter cocoa notes.' },
      { id: 'sg18', name: 'Salted Caramel Cappuccino', cat: 'signatures', sub: 'Signature Hot Creations', price: 219, vegan: false, bestseller: false, desc: 'Classic foamy cappuccino finished with house salted caramel.' },

      // 6. Cold Brew, Coconut Cloud & Gourmet Frappes (15)
      { id: 'cb1', name: 'Bulls Bro Cold Brew', cat: 'coldbrew', sub: 'Cold Brew & Speciality Tonics', price: 289, vegan: true, bestseller: false, desc: 'Our signature 18-hour cold brew blended with a tangy energy drink concentrate for an unparalleled, powerful energy boost.' },
      { id: 'cb2', name: 'Orange Tonic Cold Brew', cat: 'coldbrew', sub: 'Cold Brew & Speciality Tonics', price: 269, vegan: true, bestseller: true, desc: 'Cold brew poured over chilled tonic water and a hint of fresh orange essence for a zesty, bubbly refreshment.' },
      { id: 'cb3', name: 'Cold Brew Lemonade', cat: 'coldbrew', sub: 'Cold Brew & Speciality Tonics', price: 229, vegan: true, bestseller: false, desc: 'Ultra-smooth cold brew concentrate mixed with fresh, tart lemonade for a refreshing, slightly acidic flavour contrast.' },
      { id: 'cb4', name: 'Tonic Water Cold Brew', cat: 'coldbrew', sub: 'Cold Brew & Speciality Tonics', price: 239, vegan: true, bestseller: false, desc: 'Smooth cold brew concentrate poured over crisp tonic water and ice, creating a refreshing, lightly bitter beverage.' },
      { id: 'cb5', name: 'Classic Cold Brew (18-Hour Steeped)', cat: 'coldbrew', sub: 'Cold Brew & Speciality Tonics', price: 189, vegan: true, bestseller: true, desc: 'Coffee is slow-steeped for 18 hours to create an ultra-smooth, low-acid, and naturally sweet concentrate.' },
      { id: 'cc1', name: 'Matcha Coconut Cloud', cat: 'coldbrew', sub: 'Signature Coconut Cloud Blends', price: 279, vegan: true, bestseller: true, desc: 'Earthy, ceremonial-grade matcha blended with tropical coconut milk and a hint of vanilla for a creamy, refreshing boost.' },
      { id: 'cc2', name: 'Strawberry Coconut Cloud', cat: 'coldbrew', sub: 'Signature Coconut Cloud Blends', price: 249, vegan: true, bestseller: false, desc: 'Fresh strawberry puree and creamy coconut milk blended into a light, tropical, and deliciously vibrant refreshment.' },
      { id: 'cc3', name: 'Coffee Coconut Cloud', cat: 'coldbrew', sub: 'Signature Coconut Cloud Blends', price: 249, vegan: true, bestseller: true, desc: 'A bold shot of espresso blended with sweet coconut milk for a smooth, chilled, and non-dairy tropical coffee experience.' },
      { id: 'fp1', name: 'Walnut Brownie Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 269, vegan: false, bestseller: true, desc: 'A decadent, creamy blend featuring rich chocolate, espresso, crushed walnut brownie pieces, and a drizzle of fudge sauce.' },
      { id: 'fp2', name: 'Salted Caramel Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 249, vegan: false, bestseller: false, desc: 'Espresso and milk blended with rich caramel sauce and a hint of sea salt, topped with whipped cream and caramel drizzle.' },
      { id: 'fp3', name: 'Mocha Madness Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 249, vegan: false, bestseller: false, desc: 'A chilled, creamy fusion of chocolate and espresso, blended with ice for the ultimate frozen mocha indulgence.' },
      { id: 'fp4', name: 'Tiramisu Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 269, vegan: false, bestseller: true, desc: 'Creamy and smooth, featuring the rich flavour of tiramisu syrup blended with espresso.' },
      { id: 'fp5', name: 'Hazelnut Dream Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 249, vegan: false, bestseller: false, desc: 'A nutty classic: espresso blended with milk and sweet hazelnut syrup for a thick, aromatic, and satisfying chill.' },
      { id: 'fp6', name: 'Vanilla Bean Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 239, vegan: false, bestseller: false, desc: 'A smooth, creamy blend of espresso, milk, and intense vanilla bean essence, served over ice.' },
      { id: 'fp7', name: 'Classic Espresso Frappe', cat: 'coldbrew', sub: 'Gourmet Frappes', price: 219, vegan: false, bestseller: false, desc: 'A simple, strong, and creamy chilled espresso blend, perfect for the purist who loves the taste of blended coffee.' },

      // 7. Natural & Organic Tea Infusions + Handcrafted Iced Tea Coolers (18)
      { id: 'te1', name: 'Ceremonial Matcha', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 249, vegan: true, bestseller: true, desc: 'The highest grade of finely ground green tea. Whisked into a creamy, vibrant elixir, offering concentrated flavour, energy, and smooth, sustained focus.' },
      { id: 'te2', name: 'Classic Emerald Green Tea', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'A clean, bright, and refreshing leaf brew with a light body and a pure, palate-cleansing finish.' },
      { id: 'te3', name: 'Blue Pea Flower Infusion', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'A naturally caffeine-free herbal tisane made from the blue pea flower, known for its visual alchemy and deep sapphire hue.' },
      { id: 'te4', name: 'Moroccan Mint Elixir', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'Premium green tea perfectly balanced with fresh spearmint leaves for a clean, invigorating, and classic aromatic experience.' },
      { id: 'te5', name: 'Jasmine Pearl Harmony', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'Hand-rolled green tea buds that slowly unfurl, releasing a delicate, sweet, and mesmerising floral perfume.' },
      { id: 'te6', name: 'Sublime Rose Green Tea', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'Fine green tea gently infused with real rose petals for a soft, fragrant, and slightly sweet finish.' },
      { id: 'te7', name: 'Kashmiri Saffron Kahwa', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: true, desc: 'An exquisite traditional brew featuring green tea, cardamom, cinnamon, and precious saffron threads, topped with slivered almonds.' },
      { id: 'te8', name: 'Turmeric, Ginger & Tulsi Detox', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'An Ayurvedic powerhouse combining the warmth of fresh ginger and turmeric with holy basil (tulsi) for immunity and clarity.' },
      { id: 'te9', name: 'Ashwagandha Calming Brew', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'A restorative infusion featuring the renowned adaptogenic ashwagandha root, designed to de-stress and restore balance.' },
      { id: 'te10', name: 'Chamomile & Lavender Infusion', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'Whole chamomile flowers and fragrant lavender buds for an ultimate, naturally sweet, and profoundly relaxing infusion.' },
      { id: 'te11', name: 'Dandelion Root Purity', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'A unique, earthy infusion traditionally used to aid digestion and gently cleanse the system.' },
      { id: 'te12', name: 'Hibiscus & Citrus Spice', cat: 'teas', sub: 'Natural & Organic Tea Infusions', price: 149, vegan: true, bestseller: false, desc: 'A vibrant, crimson-colored tisane with a tart, citrus-like flavour, balanced by warming cinnamon and clove.' },
      { id: 'it1', name: 'Peach & Saffron Nectar Iced Tea', cat: 'teas', sub: 'Handcrafted Iced Tea Coolers', price: 179, vegan: true, bestseller: true, desc: 'The Leaf signature iced tea. Handcrafted black tea infused with sweet peach essence and luxurious saffron threads.' },
      { id: 'it2', name: 'Butterfly Pea "Magic" Tea Cooler', cat: 'teas', sub: 'Handcrafted Iced Tea Coolers', price: 179, vegan: true, bestseller: true, desc: 'An enchanting cold herbal infusion made from the blue pea flower, known for its deep sapphire hue that naturally shifts to vibrant purple upon the addition of fresh lemon.' },
      { id: 'it3', name: 'Watermelon & Mint Iced Tea Cooler', cat: 'teas', sub: 'Handcrafted Iced Tea Coolers', price: 179, vegan: true, bestseller: false, desc: 'The ultimate hydration. Chilled black tea blended with freshly pressed watermelon juice and muddled mint.' },
      { id: 'it4', name: 'Blueberry Iced Tea', cat: 'teas', sub: 'Handcrafted Iced Tea Coolers', price: 179, vegan: true, bestseller: false, desc: 'A beautifully balanced, crisp black tea infused with the sweet, deep flavour of wild blueberries and a hint of mint.' },
      { id: 'it5', name: 'Berry Breeze Iced Tea Infusion', cat: 'teas', sub: 'Handcrafted Iced Tea Coolers', price: 179, vegan: true, bestseller: false, desc: 'A sweet and tart, caffeine-free chiller featuring a vibrant mix of strawberry, raspberry, and other assorted berry essences.' },
      { id: 'it6', name: 'Lemon Mint Iced Tea Classic', cat: 'teas', sub: 'Handcrafted Iced Tea Coolers', price: 159, vegan: true, bestseller: true, desc: 'Crisp black tea shaken with fresh mint and perfectly balanced zesty lemon.' },

      // 8. Indulgent Shakes (12), Artisan Mocktails (13) & Basic Refreshments (4) = 29
      { id: 'sh1', name: 'Tiramisu Dream Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 249, vegan: false, bestseller: true, desc: 'Italian dessert inspired layers of creamy mascarpone, coffee essence, and cocoa dust blended to perfection.' },
      { id: 'sh2', name: 'Lotus Biscoff Crumble Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 249, vegan: false, bestseller: true, desc: 'Creamy shake infused with caramelised Lotus Biscoff spread and topped with crunchy Biscoff cookies.' },
      { id: 'sh3', name: 'Rose Chia Blend', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 219, vegan: false, bestseller: false, desc: 'A creamy, delicate shake featuring the fragrant essence of rose petals, blended with nutrient-rich chia seeds for a wholesome, textural refreshment.' },
      { id: 'sh4', name: 'Nutella Hazelnut Swirl', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 239, vegan: false, bestseller: true, desc: 'Rich Nutella chocolate hazelnut spread blended with vanilla ice cream and topped with a creamy whip.' },
      { id: 'sh5', name: 'Choco Brownie Fudge Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 249, vegan: false, bestseller: true, desc: 'Decadent dark chocolate shake blended with homemade fudgy brownie pieces and rich chocolate sauce.' },
      { id: 'sh6', name: 'Kitkat Crunch Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 239, vegan: false, bestseller: false, desc: 'A delightful blend of smooth milk chocolate and crunchy, wafer-filled Kit Kat pieces.' },
      { id: 'sh7', name: 'Oreo Cookies & Cream Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 219, vegan: false, bestseller: false, desc: 'The classic combination of crushed Oreo cookies blended into a thick, creamy vanilla base.' },
      { id: 'sh8', name: 'Minty Oreo Delight Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 229, vegan: false, bestseller: false, desc: 'The classic Oreo blend uplifted with a cool, fresh blast of natural peppermint flavour.' },
      { id: 'sh9', name: 'Blueberry Cheesecake Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 219, vegan: false, bestseller: false, desc: 'Tart blueberries blended with a creamy vanilla base, evoking the flavour of a classic cheesecake.' },
      { id: 'sh10', name: 'Strawberry Patch Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 219, vegan: false, bestseller: false, desc: 'Sweet and refreshing shake blended with real strawberry puree and a dash of cream.' },
      { id: 'sh11', name: 'Vanilla Bean Classic Shake', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 209, vegan: false, bestseller: false, desc: 'The quintessential smooth, creamy vanilla shake made with premium ice cream and vanilla bean essence.' },
      { id: 'sh12', name: 'Signature Cold Coffee Blend', cat: 'shakes', sub: 'Indulgent Shakes & Cold Blends', price: 199, vegan: false, bestseller: true, desc: 'A creamy and simple blend of strong espresso, fresh milk, and vanilla ice cream, perfect for a quick pick-me-up.' },
      { id: 'mk1', name: 'Wild Blackberry Fusion', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 249, vegan: true, bestseller: false, desc: 'A complex and vibrant blend featuring muddled wild blackberries, a hint of rosemary, and fresh lime, topped with sparkling soda.' },
      { id: 'mk2', name: 'Cinderella Sunset', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 269, vegan: true, bestseller: true, desc: 'A tropical royal blend of orange, pineapple, and lemon juices, layered with a splash of grenadine for a beautiful sunrise effect.' },
      { id: 'mk3', name: "Blue N' Pink Fizz", cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 259, vegan: true, bestseller: false, desc: 'A visually stunning, layered refresher combining vibrant blue curacao essence and tart cranberry, topped with ginger ale for a sparkling finish.' },
      { id: 'mk4', name: 'Spicy Guava Tease', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 249, vegan: true, bestseller: true, desc: 'Sweet pink guava juice and lime shaken over ice with a pinch of red chilli powder and black salt for a classic Indian flavour with a kick.' },
      { id: 'mk5', name: 'Beetroot Zest Lemonade', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 239, vegan: true, bestseller: false, desc: 'A healthy and refreshing pink blend of fresh beetroot juice, zesty lemon, and a touch of ginger, served over crushed ice.' },
      { id: 'mk6', name: 'Pineapple Sunrise Cooler', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 269, vegan: true, bestseller: false, desc: 'Bright and tangy pineapple juice blended with coconut cream and a splash of orange, evoking the perfect tropical morning.' },
      { id: 'mk7', name: 'Ocean Berry Splash', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 249, vegan: true, bestseller: false, desc: 'A refreshing cocktail of mixed forest berries and blue curacao essence, providing a beautiful deep blue ocean hue.' },
      { id: 'mk8', name: 'Blueberry Mojito', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 239, vegan: true, bestseller: true, desc: 'The classic mojito is elevated with muddled sweet blueberries, fresh mint, lime juice, and sparkling club soda.' },
      { id: 'mk9', name: 'Peachy Elixir', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 239, vegan: true, bestseller: false, desc: 'Sweet, ripe peach puree and a dash of almond syrup shaken with cranberry and lime juice for a smooth, fruity drink.' },
      { id: 'mk10', name: 'Crimson Oasis', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 249, vegan: true, bestseller: false, desc: 'A deep red, invigorating cooler made from tart cranberry, sweet apple juice, and a hint of cinnamon.' },
      { id: 'mk11', name: 'Cucumber Cooler', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 249, vegan: true, bestseller: false, desc: 'Ultra-refreshing slices of cucumber muddled with mint and lime, topped with soda water for a light, detoxifying drink.' },
      { id: 'mk12', name: 'Virgin Mojito Classic', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 229, vegan: true, bestseller: true, desc: 'The timeless refresher: fresh lime wedges and aromatic mint leaves muddled with cane sugar and topped with soda.' },
      { id: 'mk13', name: 'Mint Lemon Masala', cat: 'shakes', sub: 'Artisan Mocktails & Refreshments', price: 199, vegan: true, bestseller: false, desc: 'A refreshing Indian classic featuring lime juice, fresh mint, black salt & a touch of jeera spice.' },
      { id: 'br1', name: 'Red Bull Energy Drink', cat: 'shakes', sub: 'Basic Refreshments', price: 229, vegan: true, bestseller: false, desc: 'Chilled can of the classic energy booster.' },
      { id: 'br2', name: 'Tonic Water', cat: 'shakes', sub: 'Basic Refreshments', price: 99, vegan: true, bestseller: false, desc: 'Chilled bottled tonic water, perfect as a mixer or on its own.' },
      { id: 'br3', name: 'Aerated Soft Drink', cat: 'shakes', sub: 'Basic Refreshments', price: 79, vegan: true, bestseller: false, desc: 'A selection of chilled bottled soft drinks (Coke, Sprite, etc.).' },
      { id: 'br4', name: 'Packaged Drinking Water', cat: 'shakes', sub: 'Basic Refreshments', price: 20, vegan: true, bestseller: false, desc: 'Chilled bottled mineral water (MRP).' }
    ];

    const MOODS = {
      work: {
        title: 'Quiet velvet booths, steady Wi-Fi, and single-origin brews',
        desc: 'Drop in between 11:00 AM and 4:30 PM for calm indoor tables, accessible power sockets, and freshly brewed coffee.',
        points: [
          'Best zone: Indoor teal and burnt-orange velvet sofa corners',
          'Peak quiet hours: 11:00 AM - 4:30 PM on weekdays',
          'Lactose-Free, Soya, Oat, and Almond milk available on all coffees'
        ],
        pairing: 'Regulars pick: Cappuccino (₹169) + Signature Club Sandwich (₹249)',
        img: 'https://dt4l9bx31tioh.cloudfront.net/eazymedia/restaurant/711478/restaurant0697c527765e99.jpg?width=750&mode=fit',
        alt: 'Real photo of hot cappuccino with rosetta latte art at The Leaf'
      },
      date: {
        title: 'Wicker pendant lights on the evening balcony',
        desc: 'After sunset, our plant-lined first-floor balcony glows with wicker pendant lights and fairy lights overlooking E-7.',
        points: [
          'Best zone: Covered outdoor balcony with round wooden tables',
          'Best time: 7:00 PM - 10:30 PM (nominated Best for Date Nights in Bhopal)',
          'Share an oven-baked Mac & Cheese skillet with two signature coolers'
        ],
        pairing: 'Regulars pick: Classic Mac & Cheese (₹359) + Butterfly Pea Magic Cooler (₹179)',
        img: 'https://www.beyondthemenu.in/assets/cities/uploads/2faae34f30ffb9ddf1e4.jpg',
        alt: 'Real evening photo of the outdoor balcony seating with wicker pendant lights at The Leaf'
      },
      pets: {
        title: 'Breezy daytime patio for friends, families & pets',
        desc: 'The Leaf welcomes dogs both indoors and out on our covered terrace, with valet parking downstairs at E7/161.',
        points: [
          'Best zone: Plant-lined daytime patio or spacious indoor sofa bays',
          'Amenities: Dogs allowed inside & outside, wheelchair accessible, valet parking',
          'Great for group orders of hand-crafted pizzas, paninis, and cold brews'
        ],
        pairing: 'Regulars pick: Paneer Tikka Pizza (₹329) + 18-Hour Classic Cold Brew (₹189)',
        img: 'https://dt4l9bx31tioh.cloudfront.net/eazymedia/restaurant/711478/restaurant1697c52778c738.jpg?width=750&mode=fit',
        alt: 'Real daytime photo of the covered outdoor balcony patio at The Leaf'
      }
    };

    const state = {
      cat: 'all',
      diet: 'all',
      search: '',
      mood: 'work',
      tray: {},
      lastBookingMsg: ''
    };

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
    }

    // Check if cafe is currently open (11:00 AM to 11:30 PM)
    function updateLiveStatus() {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const isOpen = mins >= 11 * 60 && mins <= 23 * 60 + 30;
      const pill = document.getElementById('liveStatusPill');
      const txt = document.getElementById('liveStatusText');
      if (isOpen) {
        pill.classList.remove('closed');
        txt.textContent = 'Open Now • Until 11:30 PM';
      } else {
        pill.classList.add('closed');
        txt.textContent = 'Closed • Opens 11:00 AM';
      }
    }

    // Filter menu items by category, dietary tag, and search input
    function renderMenu() {
      const grid = document.getElementById('menuGrid');
      const countEl = document.getElementById('menuCountLabel');
      const q = state.search.trim().toLowerCase();
      const list = MENU_ITEMS.filter(item => {
        if (state.cat !== 'all' && item.cat !== state.cat) return false;
        if (state.diet === 'bestseller' && !item.bestseller) return false;
        if (state.diet === 'vegan' && !item.vegan) return false;
        if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q) && !item.sub.toLowerCase().includes(q)) return false;
        return true;
      });

      countEl.textContent = `Showing ${list.length} of ${MENU_ITEMS.length} items`;

      if (!list.length) {
        grid.innerHTML = '<div class="menu-card" style="grid-column:1/-1;text-align:center;">No dishes match that filter. Try clearing your search.</div>';
        return;
      }

      grid.innerHTML = list.map(item => {
        const qty = state.tray[item.id] || 0;
        return `
          <article class="menu-card">
            <div>
              <div class="menu-subcat">${item.sub}</div>
              <div class="menu-card-top">
                <h3>${item.name}</h3>
                <span class="menu-price">₹${item.price}</span>
              </div>
              <p class="menu-desc">${item.desc}</p>
            </div>
            <div class="menu-card-foot">
              <div class="tag-row">
                <span class="tag">${item.vegan ? 'Vegan Friendly' : 'Pure Veg'}</span>
                ${item.bestseller ? '<span class="tag warm">Crowd Favourite</span>' : ''}
              </div>
              <div class="qty-control">
                ${qty > 0
                  ? `<button type="button" class="qty-btn" data-dec="${item.id}" aria-label="Remove one ${item.name}">−</button>
                     <span class="mono">${qty}</span>
                     <button type="button" class="qty-btn" data-inc="${item.id}" aria-label="Add one ${item.name}">+</button>`
                  : `<button type="button" class="add-btn" data-inc="${item.id}">+ Add</button>`
                }
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function updateTrayUI() {
      let count = 0;
      let total = 0;
      const rows = [];
      for (const [id, qty] of Object.entries(state.tray)) {
        if (qty <= 0) continue;
        const item = MENU_ITEMS.find(m => m.id === id);
        if (!item) continue;
        count += qty;
        total += item.price * qty;
        rows.push(`
          <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px dashed var(--border);">
            <div>
              <div style="font-weight:600; font-size:0.93rem;">${item.name}</div>
              <div class="mono" style="color:var(--muted);">₹${item.price} × ${qty}</div>
            </div>
            <div class="qty-control">
              <button type="button" class="qty-btn" data-dec="${item.id}">−</button>
              <span class="mono">${qty}</span>
              <button type="button" class="qty-btn" data-inc="${item.id}">+</button>
            </div>
          </div>
        `);
      }
      document.getElementById('trayBadge').textContent = String(count);
      document.getElementById('trayTotal').textContent = `₹${total}`;
      document.getElementById('trayItems').innerHTML = rows.length
        ? rows.join('')
        : '<p style="color:var(--muted); margin:0;">Your tray is empty. Tap "+ Add" on any menu item to estimate your order.</p>';
    }

    function renderMood() {
      const m = MOODS[state.mood];
      document.getElementById('moodPanel').innerHTML = `
        <div>
          <h3 style="font-size:1.55rem; color:var(--forest); margin-bottom:8px;">${m.title}</h3>
          <p style="margin:0; color:var(--muted);">${m.desc}</p>
          <ul class="mood-list">
            ${m.points.map(p => `<li>${p}</li>`).join('')}
          </ul>
          <div class="mood-pairing"><strong>${m.pairing}</strong></div>
        </div>
        <div>
          <img src="${m.img}" alt="${m.alt}" />
        </div>
      `;
    }

    // Event listeners
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.cat = btn.dataset.cat;
        renderMenu();
      });
    });

    document.getElementById('dietFilter').addEventListener('change', e => {
      state.diet = e.target.value;
      renderMenu();
    });

    document.getElementById('menuSearch').addEventListener('input', e => {
      state.search = e.target.value;
      renderMenu();
    });

    document.addEventListener('click', e => {
      const inc = e.target.closest('[data-inc]');
      const dec = e.target.closest('[data-dec]');
      if (inc) {
        const id = inc.dataset.inc;
        state.tray[id] = (state.tray[id] || 0) + 1;
        renderMenu();
        updateTrayUI();
        showToast('Added to Order Tray');
      } else if (dec) {
        const id = dec.dataset.dec;
        state.tray[id] = Math.max(0, (state.tray[id] || 0) - 1);
        if (state.tray[id] === 0) delete state.tray[id];
        renderMenu();
        updateTrayUI();
      }
    });

    document.querySelectorAll('.mood-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.mood = btn.dataset.mood;
        renderMood();
      });
    });

    // Mobile drawer
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });

    // Tray modal
    const trayModal = document.getElementById('trayModal');
    document.getElementById('openTrayBtn').addEventListener('click', () => {
      updateTrayUI();
      trayModal.classList.add('open');
    });
    document.getElementById('closeTrayBtn').addEventListener('click', () => trayModal.classList.remove('open'));
    trayModal.addEventListener('click', e => { if (e.target === trayModal) trayModal.classList.remove('open'); });

    document.getElementById('clearTrayBtn').addEventListener('click', () => {
      state.tray = {};
      renderMenu();
      updateTrayUI();
      showToast('Order Tray cleared');
    });

    document.getElementById('applyToBookingBtn').addEventListener('click', () => {
      const summary = Object.entries(state.tray)
        .filter(([, q]) => q > 0)
        .map(([id, q]) => {
          const item = MENU_ITEMS.find(m => m.id === id);
          return item ? `${q}x ${item.name}` : '';
        })
        .filter(Boolean)
        .join(', ');
      if (!summary) {
        showToast('Add at least one item first');
        return;
      }
      document.getElementById('bookingNotes').value = `Pre-selected items: ${summary}`;
      trayModal.classList.remove('open');
      document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
      showToast('Added items to reservation notes');
    });

    // Booking form
    const dateInput = document.getElementById('visitDate');
    const todayIso = new Date().toISOString().split('T')[0];
    dateInput.min = todayIso;
    dateInput.value = todayIso;

    document.getElementById('bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('guestName').value.trim();
      const phone = document.getElementById('guestPhone').value.trim();
      const date = document.getElementById('visitDate').value;
      const time = document.getElementById('visitTime').value;
      const guests = document.getElementById('guestCount').value;
      const zone = document.getElementById('seatingZone').value;
      const notes = document.getElementById('bookingNotes').value.trim();
      const errEl = document.getElementById('formError');

      if (!name || phone.replace(/\D/g, '').length < 10 || !date) {
        errEl.textContent = 'Please enter your name, a valid 10-digit phone number, and a visit date.';
        errEl.style.display = 'block';
        return;
      }
      errEl.style.display = 'none';

      const msg = `Hi The Leaf Cafe! Table request from ${name} (${phone}) for ${guests} guest(s) on ${date} at ${time} (${zone}).${notes ? ' Notes: ' + notes : ''}`;
      state.lastBookingMsg = msg;
      document.getElementById('confirmSummary').textContent = `${name} • ${guests} guest(s) on ${date} at ${time} (${zone}).`;
      document.getElementById('whatsappLink').href = `https://wa.me/917000109775?text=${encodeURIComponent(msg)}`;
      document.getElementById('bookingConfirm').classList.add('show');
      showToast('Table request prepared!');
    });

    document.getElementById('copyBookingBtn').addEventListener('click', () => {
      if (!state.lastBookingMsg) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.lastBookingMsg).then(() => showToast('Copied to clipboard'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = state.lastBookingMsg;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('Copied to clipboard');
      }
    });

    // Initialize page
    updateLiveStatus();
    renderMenu();
    updateTrayUI();
    renderMood();
