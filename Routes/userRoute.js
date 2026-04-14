const express = require('express');
const router = express.Router();
const User=require('../Models/User');

const{jwtAuthMiddleware,GenerateToken}=require('../jwt')

router.post('/signup', async (req, res) => {
    try {
        
        const data = req.body;  //data in req body
        const newUser = new User(data);

        const response = await newUser.save();  //save the data
        console.log('Data Saved');
        res.status(200).json({Data:response})

     

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

//login route
router.get('/login', async (req, res) => {
    try {
        
        const { username, password } = req.body  //data in req body

        const user = await User.findOne({ username: username })  //find user

        //if user not found
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ error: 'Invalid username or password' })
        }
        const payload={
            id:user.id
        }
        
        const token=GenerateToken(payload)

       

        res.status(200).json({ Data:user,Token:token });


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal server error' })
    }
})

router.get('/',jwtAuthMiddleware,async(req,res)=>{
    try {
        const user= await User.find();
        res.status(200).json({data:user});
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' })
    }
})



module.exports=router