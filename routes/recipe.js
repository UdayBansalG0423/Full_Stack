const express = require('express');
const Recipe = require('../models/recipe');

const router = express.Router();

function isLoggedIn(req, res, next) {
	if (req.isAuthenticated()) return next();
	return res.redirect('/login');
}

router.get('/', isLoggedIn, async (req, res) => {
	const recipes = await Recipe.find({}).populate('author');
	res.render('recipes-index', { recipes });
});

router.post('/', isLoggedIn, async (req, res) => {
	const { dishName, ingredients, cookingTime, difficulty, instructions } = req.body;
	const ingredientList = ingredients
		.split(',')
		.map((item) => item.trim())
		.filter((item) => item.length > 0);

	await Recipe.create({
		dishName,
		ingredients: ingredientList,
		cookingTime,
		difficulty,
		instructions,
		author: req.user._id,
	});

	res.redirect('/recipes');
});

module.exports = router;
