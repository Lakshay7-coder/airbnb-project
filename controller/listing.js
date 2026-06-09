const Listing = require("../models/listing");
// controller - index routed
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index", { allListings });
};
module.exports.renderNewForm = (req,res) =>{
    res.render("listings/new");
}
module.exports.showListing =async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id).populate({
        path:"reviews",   //nested populate
        populate:{
        path:"author",
    },
    }).populate("owner");
        if (!listing) {
        req.flash("error", "listing you requested for does not exist!");
        return res.redirect("/listings");   // ✅ ADD return
    }
    console.log(listing);
    res.render("listings/show", { listing });
}
module.exports.createListing = async (req, res,next) => {
    let url =req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image ={url,filename};
    req.flash("success","New List Created!");
    await newListing.save();
    res.redirect("/listings");
};
module.exports.renderEditform =async (req, res) => {
    const listing = await Listing.findById(req.params.id);
   let orginalImageUrl =  listing.image.url;
   orginalImageUrl =orginalImageUrl.replace("/upload","/upload/w_250"); //to decrease img quality
    res.render("listings/edit", { listing ,orginalImageUrl});
}
module.exports.updateListing =async (req, res) => {
    let { id } = req.params;
   let listing= await Listing.findByIdAndUpdate(id,req.body.listing);
   if( typeof req.file !== "undefined"){
    let url =req.file.path;
    let filename = req.file.filename;
    listing.image ={url,filename};
    await listing.save();
   }

req.flash("success","Listing Updated");
    res.redirect(`/listings/${id}`);
};
module.exports.destroyListing =async (req, res) => {
    await Listing.findByIdAndDelete(req.params.id);
      req.flash("success","list deleted!!");
    res.redirect("/listings");
};