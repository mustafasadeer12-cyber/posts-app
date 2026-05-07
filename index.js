// const express = require ('express') // load express packeage
// const app = express(); // create your app from express.
// const path = require('path') // load node's path tool (for folder path)
// const { v4: uuid4 } = require ('uuid'); // load uuid, grab v4 function.
// const methodOverride = require ('method-override'); // load method-override package.


// app.use(express.urlencoded({ extended: true })); // parse html from data to req.body
// app.use(express.json()); // parse JSON data to req.body
// app.use(methodOverride('_method')); // fake PATCH/DELETE
// app.set('views', path.join(__dirname, 'views')) // tell express where ejs files live
// app.set('view engine', 'ejs'); // tell express to use EJS for templates.


// let posts = [
//     { id: uuid4(), title:'Spanish', body: 'hola'},
//     { id: uuid4(), title:'German', body: 'Halo'},

// ]


// // index - shows all comments
// app.get('/posts', (req, res) => {
//     res.render('posts/index', { posts })
// })



// // NEW - show form to create
// app.get('/posts/new', (req, res) => {
//     res.render('posts/new')
// })


// // CREATE - receive form data
// app.post('/posts', (req, res) => {
//     const { title, body } = req.body;
//     posts.push({ id:uuid4(), title, body });
//     res.redirect('/posts');
// })
// // SHOW - show one comment
// app.get('/posts/:id', (req, res) => {
//     const { id } = req.params;
//     const post = posts.find(p => p.id === id)
//     res.render('posts/show', { post })
// })
// //EDIT - show edit form
// app.get('/posts/:id/edit', (req, res) => {
//     const { id } = req.params;
//     const post = posts.find(p => p.id === id);
//     res.render('posts/edit', { post })
// })


// // UPDATE - RECEIVE EDIT FROM DATA
// app.patch('/posts/:id', (req, res) => {
//     const { id } = req.params;
//     const foundPost = posts.find(p => p.id === id);
//     const newBodyText = req.body.body;
//     foundPost.body = newBodyText;
//     res.redirect('/posts')
// })



// //DELETE - remove a post
// app.delete('/posts/:id', (req, res) => {
//     const { id } = req.params;
//     posts = posts.filter(p => p.id !== id);
//     res.redirect('/posts')
// })


// app.listen(3000, () => {
//     console.log('We are live on 3000 Monte Carlo');
// })




















const express = require('express');
const app = express();
const path = require('path')
const methodOverride = require('method-override');
const { v4: uuid } = require('uuid');




app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


let posts = [
    { id: uuid(), title: 'Gemini', body: 'made by Google' },
    { id: uuid(), title: 'Claude', body: 'made by Anthropic' },
    { id: uuid(), title: 'ChatGPT', body: 'made by OpenAI.' } // تأكد من الـ lowercase هنا
];

//index/ shows all 
app.get('/posts', (req, res) => {
    res.render('posts/index', { posts });
})




//new posts
app.get('/posts/new', (req, res) => {
    res.render('posts/new');
})




//CREATE - receiving form data
app.post('/posts', (req, res) => {
    const { title, body } = req.body
    posts.push({ id: uuid(), title, body });
    res.redirect('/posts')
})

//SEARCHING FOR POSTS 
app.get('/posts/:id', (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id)
    res.render('posts/show', { post }) 
})


//edit post using id
app.get('/posts/:id/edit', (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    res.render('posts/edit', { post })
})

//UPDATE - RECEIVE EDIT FROM DATA
app.patch('/posts/:id', (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    const { body } = req.body;
    post.body= body;
    res.redirect('/posts');
})



//DELETE
app.delete('/posts/:id', (req, res) => {
    const { id } = req.params;
    posts = posts.filter(p => p.id !== id)
    res.redirect('/posts')
})





app.listen(3000, () => {
    console.log('Live from RDR1, port 3000')
})



// "I'm setting the view engine to EJS
// , and I'm using path.join to make sure the views directory is found regardless of where I launch the app."