const index = (req, res) => {
    res.render('index', {
        title: 'Travlr Gateways',
        tagline: 'Explore the world with us'
    });
};

MediaSourceHandle.exports = {
    index
};