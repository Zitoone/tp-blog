const Post = require('../models/postsModel')


exports.createNewPost = async(req,res)=>{

    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        authorId: req.user.id,
        authorName: req.user.username
    })
        try{
            const newPost = await post.save()
            res.status(201).json(newPost)
        }catch (err){
            res.status(400).json({message: err.message})
        }
}

exports.getAllPosts = async (req,res)=>{
    try{
        const posts = await Post.find()
        res.json(posts)
    }catch (err){
        res.status(500).json({message: err.message})
    }
}

exports.updatePost = async (req,res)=>{
    try{
        const post = await Post.findById(req.params.id)
            if(post == null){
                res.status(404).json({message: "Produit non trouvé"})
            }
            if(req.body.title != null){
                post.title = req.body.title
            }
            if(req.body.content != null){
                post.content = req.body.content
            }
            if(req.body.author != null){
                post.author = req.body.author
            }

            const updatePost = await post.save()
            res.json(updatePost)
        
    }catch(err){
        res.status(400).json({message: err.message})
    }
}

exports.deletePost = async(req,res)=>{
    try{
        const post = await Post.findById(req.params.id)
        if(post == null){
                res.status(404).json({message: "Produit non trouvé"})
            }
        await post.deleteOne()
        res.json({message: "Article supprimé"})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}