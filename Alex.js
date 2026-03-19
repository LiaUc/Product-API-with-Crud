import express from 'express'
const app = express();
app.use(express.json());

let products = [];
let nextId = 1;

app.get('/', (req,res) => {
    res.send('WELCOME TO PRODUCT API')
});
// CREATE product

app.post ('/products', (req, res) => {
    const {name, price, size} = req.body;

    if (!name || !price || !size) {
        return res.status(400).send('All fields required');
    }
    const newProduct = {id: nextId++,name, price, size};
    products.push(newProduct);
    console.log("successfully added:",newProduct);
    console.log("current array length:", products.length);
    res.status(201).json(newProduct);
});

app.get ('/products', (req, res) => {
    res.json(products);
});

//GET product BY ID

app.get('/products/:id', (req, res) => {
    const searchId = parseInt
        (req.params.id);
    const product = products.find(p => p.id === searchId);
        if (!product) {return
        res.status(404).send('product not found');
        }
        res.json(product);
});

//UPDATE product

app.put('/products/:id', (req, res) => {
    const product = products.find (p => p.id === parseInt
      (req.params.id));
      if (!product) returnres.status(404).send
      ('product not found');
      
      const {name,price, size} =req.body;
      product.name=name || product.name;
      product.price = price || product.price;
      product.size = size || product.size;

      res.json({message: 'product updated', product});
});

//DELETE product

app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === 
        parseInt(req.params.id));
        if (index === -1) return
        res.status(404).send('product not found');

        products.splice(index, 1);
        res.send('product deleted successfully');
});

app.listen(3000, () => {
    console.log('server is running on port3000');
});