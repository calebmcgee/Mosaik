require('dotenv').config();
const express = require('express');
const path = require('node:path');
const session = require('express-session');
const passport = require('./config/passport');

const loginRouter = require('./routes/loginRouter');
const postsRouter = require('./routes/postsRouter');
const usersRouter = require('./routes/usersRouter');
const commentsRouter = require('./routes/commentsRouter');
const relationsRouter = require('./routes/relationsRouter');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

const assetsPath = path.join(__dirname, '/public');
app.use(express.static(assetsPath));
app.set('views', path.join(__dirname, '/views'));
app.set('view engine', 'ejs');

// Replace cats with a .env secret later
app.use(session({ secret: 'cats', resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/api', loginRouter);
app.use('/api/posts', postsRouter);
app.use('/api/users', usersRouter);
app.use('/api/comments', commentsRouter);
app.use('/api/relations', relationsRouter);

app.use(errorHandler);

app.listen(PORT, (err) => {
    if (err) {
        throw err;
    }
    console.log(`App listening on port ${PORT}.`);
});
