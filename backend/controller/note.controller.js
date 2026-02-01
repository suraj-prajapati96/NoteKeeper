import Note from '../models/note.model.js'
export const createNote = async(req,res)=>{

    try {
        const {title,content}=req.body;
        if(!title||!content){
            return res.status(400).json({messsage:"Title and content are required"});
        }
        const newNote = new Note({title,content});
        await newNote.save();
        res.status(201).json(newNote)
    } catch (error) {
        res.status(500).json({messsage:error.message});
    }

}
export const getNotes = async(req,res)=>{
    try {
        const notes =await Note.find().sort({createAt:-1});
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({messsage:error.message});     
    }
}
export const updateNote = async(req,res)=>{
    try {
        const {title,content}=req.body;
        const updateNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true})
        if(!updateNote){
            return res.status(404).json({message:"Note not update"});
        }
        res.status(200).json(updateNote)
    } catch (error) {
        res.status(500).json({messsage:error.message});    
        
    }
}
export const deleteNote = async(req,res)=>{
    try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id)
        if(!deleteNote){
            return res.status(404).json({message:"Note not update"});
        }
        res.status(200).json("Note delete successfully")
    } catch (error) {
        res.status(500).json({messsage:error.message});    
        
    }
}