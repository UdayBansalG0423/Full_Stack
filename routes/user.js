const express = require('express');
const passport = require('passport');
const User = require('../models/user');

const router = express.Router();

router.get('/register', (req, res) => {
	res.render('register');
});

router.post('/register', async (req, res) => {
	try {
		const { fullName, country, dietaryPreference, username, password } = req.body;
		const newUser = new User({ fullName, country, dietaryPreference, username });
		const registeredUser = await User.register(newUser, password);

		req.login(registeredUser, (err) => {
			if (err) return res.redirect('/login');
			return res.redirect('/recipes');
		});
	} catch (err) {
		res.status(400).send(err.message);
	}
});

router.get('/login', (req, res) => {
	res.render('login');
});

router.post(
	'/login',
	passport.authenticate('local', { failureRedirect: '/login' }),
	(req, res) => {
		res.redirect('/recipes');
	}
);

router.get('/logout', (req, res, next) => {
	req.logout((err) => {
		if (err) return next(err);
		res.redirect('/login');
	});
});

module.exports = router;
