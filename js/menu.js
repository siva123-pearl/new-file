
const menu = [
    // SOUPS
    {name:"Insalata di Salad Caesar",category:"Soups",price:199,image:"https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600"},
    {name:"Greek Salad",category:"Soups",price:245,image:"https://b.zmtcdn.com/data/dish_photos/6f3/8f1129b4deab3d2dd0c581335c9ab6f3.jpg?w=600"},
    {name:"Greek Chicken Salad",category:"Soups",price:325,image:"https://b.zmtcdn.com/data/dish_photos/52e/47c25de637707ec2b5db227108c3a52e.jpg?w=600"},
    {name:"Insalata di Non Veg Caesar Chicken",category:"Soups",price:215,image:"https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600"},
    {name:"Creamy Tomato Basil Soup",category:"Soups",price:155,image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600"},
    {name:"Creamy Broccoli Soup",category:"Soups",price:155,image:"https://b.zmtcdn.com/data/dish_photos/9af/c1c94e157aa0f60626958eab686c09af.jpg?w=600"},
    {name:"Veg Manchow Soup",category:"Soups",price:155,image:"https://b.zmtcdn.com/data/dish_photos/82c/65458ddef10e21553e92d4760a4f282c.jpg?w=600"},
    {name:"Sweet Corn Soup (Veg)",category:"Soups",price:155,image:"https://b.zmtcdn.com/data/dish_photos/bc5/280239721d8e576445e26d2467332bc5.jpg?w=600"},
    {name:"Tom Yum Soup (Chicken)",category:"Soups",price:199,image:"https://images.deliveryhero.io/image/global-menu-service/FP_MY/vendor/f5vs/product/ef1ee750-6084-49c4-8eaa-b62fd402faa2.jpg?w=600"},
    {name:"Veg Clear Soup",category:"Soups",price:199,image:"https://img-global.cpcdn.com/steps/2bd8df225e5c9ce6/400x400cq80/photo.jpg?w=600"},
    {name:"Sweet Corn Soup (Chicken)",category:"Soups",price:199,image:"https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=600"},
    {name:"Chicken Clear Soup",category:"Soups",price:199,image:"https://b.zmtcdn.com/data/dish_photos/7fc/efcb0b7c74f24fb161ebfdbd427557fc.jpg?w=600"},

    // TANDOOR
    {name:"Chicken Tikka",category:"Tandoor",price:340,image:"https://b.zmtcdn.com/data/dish_photos/f0e/fcabbb148b1a5998112b1df7d732af0e.png?w=600"},
    {name:"Malai Tikka",category:"Tandoor",price:350,image:"https://b.zmtcdn.com/data/dish_photos/4d0/969bd78e30b07feb42c4f67e614a14d0.png?w=600"},
    {name:"Afghani Chicken Tikka",category:"Tandoor",price:360,image:"https://b.zmtcdn.com/data/dish_photos/047/f0b9a99939825567095a81bda339d047.png? w=600"},
    {name:"Tandoori Prawns",category:"Tandoor",price:399,image:"https://b.zmtcdn.com/data/dish_photos/1c6/2c65d820338287f4594934af4d36b1c6.jpg?w=600"},
    {name:"Mutton Seekh Kebab",category:"Tandoor",price:450,image:"https://b.zmtcdn.com/data/dish_photos/55e/f08a5d0a0f076bc3accf11805922655e.jpg?w=600"},
    {name:"Chicken Hariyali Kebab",category:"Tandoor",price:310,image:"https://b.zmtcdn.com/data/dish_photos/90a/ffae44efa389e0860603dd3449e4690a.jpg?w=600 "},
    {name:"Ajwain Fish Tikka",category:"Tandoor",price:375,image:"https://b.zmtcdn.com/data/dish_photos/cbc/07bc485b6e41f5c97779653cd6047cbc.png?w=600"},
    {name:"Paneer Tikka Shashlik",category:"Tandoor",price:299,image:"https://b.zmtcdn.com/data/dish_photos/6d1/7bfcf2f3a2f6fe029b5e7f7420b8d6d1.jpg?w=600"},
    {name:"Paneer Malai Tikka",category:"Tandoor",price:325,image:"https://b.zmtcdn.com/data/dish_photos/c4d/e79674aab529207f745dfb90601ebc4d.jpg?w=600"},
    // BREADS
    {name:"Garlic Naan",category:"Breads",price:90,image:"https://b.zmtcdn.com/data/dish_photos/63c/51a6251dc925c42838999f13c5afc63c.jpg?w=600"},
    {name:"Butter Naan",category:"Breads",price:90,image:"https://b.zmtcdn.com/data/dish_photos/57e/e8d46f0bb375bb2421a5639b2042357e.jpg?w=600"},
    {name:"Pudina Paratha",category:"Breads",price:110,image:"https://b.zmtcdn.com/data/dish_photos/226/64472be9b6eafc5f86b4f2fb7604f226.jpg?w=600"},
    {name:"Plain Naan",category:"Breads",price:75,image:"https://b.zmtcdn.com/data/dish_photos/550/2eaafe845790efccca78c39711b43550.jpg?w=600  "},
    {name:"Tandoori Paratha",category:"Breads",price:80,image:"https://emersondhaba.com/wp-content/uploads/2025/08/Tandoori-Paratha-1.jpg?w=600"},
    {name:"Tandoori Roti",category:"Breads",price:75,image:"https://www.whiskaffair.com/wp-content/uploads/2020/08/Tandoori-Roti-2-1-1200x1800.jpg?w=600"},

    // RICE AND NOODLES
    {name:"Veg Mongolian Fried Rice",category:"Rice & Noodles",price:259,image:"https://i.ytimg.com/vi/vqI7QJ1qBec/maxresdefault.jpg?w=600"},
    {name:"Veg Basil Curry Fried Rice",category:"Rice & Noodles",price:210,image:"https://i.pinimg.com/736x/71/19/ea/7119eafc89f1a6c1c9c48f3071761999.jpg?w=600"},
    {name:"Chicken Mongolian Fried Rice",category:"Rice & Noodles",price:299,image:"https://b.zmtcdn.com/data/dish_photos/acd/d69824890a067bee5186a82573360acd.jpg?w=600"},
    {name:"Chicken Basil Curry Fried Rice",category:"Rice & Noodles",price:299,image:"https://b.zmtcdn.com/data/dish_photos/e85/1c1a5d8467e00816d81071166b152e85.jpg?w=600"},
    {name:"Mixed Meat Mongolian Fried Rice",category:"Rice & Noodles",price:179,image:"https://b.zmtcdn.com/data/dish_photos/f4f/83615a96fbe8bfb830a2a202c1eb1f4f.jpg?w=600"},
    {name:"Seafood Mongolian Fried Rice",category:"Rice & Noodles",price:219,image:"https://grilling4all.com/cdn/shop/articles/opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2008__08__shrimp-fried-rice-horiz-a-1600-1d45831476cb4e89a385b58b716bca26_acd1a4bc-c7d3-4167-bf04-228c1801_91637691-b5ff-4c49-9a2b-06a099efb372.jpg?w=600"},
    {name:"Veg Singapore Fried Rice",category:"Rice & Noodles",price:199,image:"https://tse3.mm.bing.net/th/id/OIP.B-ijobMl08JwXKvIS0g5AHaE8?w=600"},
    {name:"Chicken Mongolian Fried Rice",category:"Rice & Noodles",price:239,image:"https://tse3.mm.bing.net/th/id/OIP.B-ijobMl08JwXKvIS0g5AHaE8?w=600"},
        
    // CONTINENTAL
    {name:"French Fries",category:"Continental",price:149,image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"},
    {name:"Chicken Satay",category:"Continental",price:249,image:"https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=600"},
    {name:"Fish and Chips",category:"Continental",price:299,image:"https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=600"},
    {name:"Stuffed Mushroom",category:"Continental",price:199,image:"https://images.unsplash.com/photo-1505576399274-565b52d4ac71?w=600"},

    // INTERNATIONAL
    {name:"Mac and Cheese",category:"International",price:249,image:"https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=600"},
    {name:"Thai Green Curry",category:"International",price:279,image:"https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600"},
    {name:"Alfredo Pasta Veg",category:"International",price:229,image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"},
    {name:"Alfredo Pasta Chicken",category:"International",price:279,image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"},
    {name:"Golden Baby Corn",category:"International",price:199,image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600"},
    {name:"Chicken Manchurian",category:"International",price:249,image:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600"},

    // BASIL SPECIALS
    {name:"Basil Lamb Chops",category:"Basil Specials",price:449,image:"https://images.unsplash.com/photo-1544025162-d76694265947?w=600"},
    {name:"Basil Grilled Chicken",category:"Basil Specials",price:349,image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"},
    {name:"Basil Chicken Ala Kiev",category:"Basil Specials",price:329,image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600"},

    // INDIAN GRAVY
    {name:"Dal Fry",category:"Indian Gravy",price:159,image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"},
    {name:"Paneer Butter Masala",category:"Indian Gravy",price:229,image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"},
    {name:"Veg Kadai",category:"Indian Gravy",price:199,image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600"},
    {name:"Chicken Masala",category:"Indian Gravy",price:269,image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"},
    {name:"Kadai Chicken",category:"Indian Gravy",price:289,image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600"},
    {name:"Mutton Rogan Josh",category:"Indian Gravy",price:349,image:"https://images.unsplash.com/photo-1545247181-516773cae754?w=600"},

    // SOUTH INDIAN
    {name:"Era Thokku",category:"South Indian",price:299,image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600"},

    // BIRYANI
    {name:"Bamboo Chicken Biryani",category:"Biryani",price:299,image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"},

    // MILKSHAKES
    {name:"Chocolate Milkshake",category:"Milkshakes",price:149,image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"},
    {name:"Oreo Milkshake",category:"Milkshakes",price:169,image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"},
    {name:"Strawberry Milkshake",category:"Milkshakes",price:149,image:"https://images.unsplash.com/photo-1553787499-6f9133860278?w=600"},
    {name:"Basil Special Brownie Milkshake",category:"Milkshakes",price:199,image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"},

    // DESSERTS
    {name:"Chocolate Brownie",category:"Desserts",price:149,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"},
    {name:"Caramel Custard",category:"Desserts",price:129,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"},
    {name:"Fried Ice Cream",category:"Desserts",price:169,image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"}
];

let selectedCategory = "All";

function displayCategories() {
    const container = document.getElementById("categories");
    container.innerHTML = "";

    const categories = ["All", ...new Set(menu.map(item => item.category))];

    categories.forEach(category => {
        const button = document.createElement("button");
        button.className = "category-btn" +
            (selectedCategory === category ? " active" : "");
        button.textContent = category;

        button.onclick = () => {
            selectedCategory = category;
            displayCategories();
            displayMenu();
        };

        container.appendChild(button);
    });
}

function displayMenu() {
    const container = document.getElementById("menu-list");
    const search = document.getElementById("search").value.toLowerCase();

    container.innerHTML = "";

    const filtered = menu.filter(item =>
        (selectedCategory === "All" ||
         item.category === selectedCategory) &&
        item.name.toLowerCase().includes(search)
    );

    if (!filtered.length) {
        container.textContent = "No dishes found.";
        return;
    }

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "food-card";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        img.loading = "lazy";

        img.onerror = () => {
            img.src = "https://placehold.co/600x400?text=Food+Image";
        };

        const info = document.createElement("div");
        info.className = "food-info";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const category = document.createElement("p");
        category.textContent = item.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = "₹" + item.price;

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Add to Cart";
        button.onclick = () => addToCart(item);

        info.append(title, category, price, button);
        card.append(img, info);
        container.appendChild(card);
    });
}

document.getElementById("search")
    .addEventListener("input", displayMenu);

displayCategories();
displayMenu();
