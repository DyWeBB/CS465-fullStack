const hbs = require('hbs');

app.set('view engine', hbs);
app.set('views', path.join(__dirname, 'app_server', 'views'));

hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'layouts')
);



const indexRouter = require('.app_server/routes/index');

app.use('/', indexRouter);