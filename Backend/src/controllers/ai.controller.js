const aiServices=require("../services/ai.servics");

module.exports.getReview=async(req,res)=>{
     const code=req.body.code;
     if(!code){
        return res.status(400).send("prompt is required");
     }
     const response=await aiServices.generateResponse(code);
     res.send(response);
    }