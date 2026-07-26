

const Profile = require("../models/Profile");

// CREATE PROFILE
exports.createProfile = async (req, res) => {
  try {
    const profile = await Profile.create(req.body);

    res.status(201).json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET PROFILE
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne();

    res.json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
exports.getProfile=async(req,res)=>{

try{

const profile=await Profile.findOne();

res.json({
success:true,
profile
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};


exports.updateProfile=async(req,res)=>{

try{

const profile=await Profile.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

res.json({

success:true,

profile

});

}catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};