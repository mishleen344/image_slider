//Get Slider Items | Array.from [ES6 Feature]
var sliderImages = Array.from(document.querySelectorAll(".slider-container img"));

// get number of slides
var slidesCount = sliderImages.length;

//Set current slides
var currentSlide = 1;

// slide number  Element
var slideNumberElement = document.getElementById("slide-number");

// previous and Next Button 
var nextButton = document.getElementById("next");
var prevButton = document.getElementById("prev");

//Handel Click on Previous and Next Button
nextButton.onclick = nextSlide;
prevButton.onclick = prevSlide;

//Create The Main ul element
var paginationElement = document.createElement("ul");

//Set Id on created ul element 
paginationElement.setAttribute("id" , "pagination-ul");

//create list Items Based On SLides Count
for(var i =1;i<=slidesCount;i++)
{
    // create li 
    var paginationItem = document.createElement("li");
    //Set Custom Attribute
    paginationItem.setAttribute("data-index" , i);
    //set Item content
    paginationItem.appendChild(document.createTextNode(i));
    //Append Items to the main list
    paginationElement.appendChild(paginationItem);

}
// add the created ul element to the page
document.getElementById('indicators').appendChild(paginationElement);

//Get the new created ul
var paginationCreatedUl = document.getElementById("pagination-ul");

//Get Pagination Items | Array.from [ES6 Feature]
var paginationBullets = Array.from(document.querySelectorAll("#pagination-ul li"));

//loop through All Bullets Items
for(var i = 0 ;i< paginationBullets.length;i++)
{
    paginationBullets[i].onclick = function(){
        currentSlide = parseInt(this.getAttribute("data-index"));
        theChecker();
    }
}

//Trigger The theChecker function
theChecker();

// next slide function 
function nextSlide()
{
    if(nextButton.classList.contains("disabled"))
    {
        return false;

    }
    else{
        currentSlide++;
    theChecker();
    }
}
// previous slide function 
function prevSlide()
{
    if(prevButton.classList.contains("disabled"))
    {
        return false;

    }
    else{
        currentSlide--;
    theChecker();
    }

}
// THe checker function
function theChecker()
{   // set the slide number
    slideNumberElement.textContent = `Slide #`+ (currentSlide) + ` of ` + (slidesCount);

    // remove All Active Classes 
    removeAllActive();

    //Set Active Class On Current Slide
    sliderImages[currentSlide - 1].classList.add("active");

    // Set Active class On current pagination Item
    paginationCreatedUl.children[currentSlide - 1].classList.add("active");

    // Check if Current Slide is the first
    if(currentSlide == 1)
    {
        // Add Disabled class on previous button
        prevButton.classList.add("disabled");
    }
    else
    {
        // remove Disabled class on previous button
        prevButton.classList.remove("disabled");
    }

    if(currentSlide === slidesCount)
    {
        nextButton.classList.add("disabled");
    }
    else{
        nextButton.classList.remove("disabled");
    }
}

// REmove All Active Classes from Images And pagination Bullets
function removeAllActive(){
    // loop through Images
    sliderImages.forEach(function(img){
        img.classList.remove("active");
    });

    //Loop Through Pagination Bullets
    paginationBullets.forEach(function(bullet){
        bullet.classList.remove("active");
    });
}