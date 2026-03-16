const Note = require('../models/note.model');
const noteCltr = {};

noteCltr.list = async (req, res) => {
    try{
        let notes;
        if(req.role == 'admin'){
            notes = await Note.find();
        }else{
            // note.filter(ele => ele.user === req.userId) in js level
         notes = await Note.find({user:req.userId}); // this is for database level
        //console.log(notes);
        }
        res.json(notes);
        
    }catch(err){
        console.log(err);
        res.status(500).json({error:'something went wrong!!!'});
    }
}

noteCltr.show = async (req,res) =>{
    const noteId = req.params.noteId;
    try{
        // note.find(ele => ele._id == noteIs && user == req.userId)
        const notes = await Note.findOne({ _id:noteId , user:req.userId });
        if(!notes){
            return res.status(404).json({});
        }
        res.json(notes);
    }catch(err){
        console.log(err);
        res.status(500).json({error:'Something went wrong!!!'});
    }
}

noteCltr.create = async (req, res) => {
    const body = req.body;
    // console.log(body);
    try{
        const note = new Note(body);
        note.user = req.userId; // befor saving record  assig the currently loggdin  users id;
        //console.log(note.user);
        await note.save();
        res.status(201).json(note);
    }catch(err){
        console.log(err);
        res.status(400).json(err);
    }
}

noteCltr.update = async (req,res) => {
    const noteId = req.params.noteId;
    const body = req.body;
    try{
        const note = await Note.findOneAndUpdate( { _id:noteId , user : req.userId } , body , {new:true});//{new:true} - is used to get the updated data display. otherwise eventhough it has updated it displays previous record
        if(!note){
            return res.status(404).json({});
        }
        res.json(note);
    }catch(err){
        console.log(err);
        res.status(500).json({error:'Something went wrong!!!'})
    }
}
noteCltr.remove = async (req, res) => {
    const noteId = req.params.noteId;
    const body = req.body;
    console.log(noteId);
    try{
        const note = await Note.findOneAndDelete({ _id: noteId , user : req.userId });
        if(!note){
            return res.status(404).json({});
        }
        res.json(note);

    }catch(err){
        console.log(err);
        res.status(500).json({error:'something went wrong!!!'});
    }
}
module.exports = noteCltr;