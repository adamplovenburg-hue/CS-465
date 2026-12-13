const tripsEndpoint = 'http://localhost:3000/api/trips';

/* GET travel page */
const travel = async (req, res) => {
    try {
        const response = await fetch(tripsEndpoint);

        if (!response.ok) {
            return res.status(response.status).send(
                'Unable to retrieve trips'
            );
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });

    } catch (err) {
        console.error(err);
        res.status(500).send('Unable to load travel information');
    }
};

module.exports = {
    travel
};

