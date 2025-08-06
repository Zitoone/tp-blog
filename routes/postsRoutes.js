const express = require('express')
const router = express.Router()
const postsController=require('../controllers/postsControllers')
const authMiddleware=require('../middlewares/authMiddleware')

// Créer les routes
router.get('/', postsController.getAllPosts)

router.post('/',authMiddleware, postsController.createNewPost)
router.put('/:id', authMiddleware, postsController.updatePost)
router.delete('/:id', authMiddleware, postsController.deletePost)

module.exports = router