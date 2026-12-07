
//////////Gallery 
//Functional code for inserting images from storagelist.js

//get the container
const galleryBox = document.getElementById("gallery");

//list the objects with their images
const mythList = {morpho, cobalt, archer, friday, florian, tartetatin, eli, neptune};

//select this myth
for (i = 0; i < Object.keys(mythList).length; i++) {

	//if this is the current myth
	if (Object.keys(mythList)[i] == currentmyth) {

		//get all images
		var mythImages = Object.values(mythList)[i];

		//if there's none, just do that and bounce
		if (mythImages.length == 0) {
			galleryBox.innerHTML = "Nothing here yet!";
		} else {
			//cycle through them
			for (j = 0; j < mythImages.length; j++) {
				//get artist & name
				var artistName = mythImages[j].artist;
				var imageUrl = mythImages[j].url;

				//add the image to the gallery
				galleryBox.insertAdjacentHTML('beforeend', '<button class="image-wrapper"><img src="' + imageUrl + '">' + '<span class="artist-name">' + artistName + '</span>' + '</button>');
			}

			//and then add event listeners to them all so they can be opened
			galleryBox.querySelectorAll('button').forEach((button) => {
			  button.addEventListener('click', imageToggle);
			});
		}

	} 
}


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Event listeners for all keypress functions

document.addEventListener("keydown", keyPress);

function keyPress (e) {
  if(e.key === "Escape") {
    escapeClose();
  }

  if(e.key === "ArrowLeft") {
    tabLeft();
  }

  if(e.key === "ArrowRight") {
    tabRight();
  }
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//This lets all display images open to a modal view
var imageWrapper = document.querySelectorAll(".image-wrapper");
//add listeners to all of the icons
for (i = 0; i < imageWrapper.length; i++) {
  imageWrapper[i].addEventListener('click', imageToggle);
}

function imageToggle() {

	//open this modal
	if(!this.classList.contains("open")) {
			//then add open to this one
    	this.classList.add("open");
    	setTimeout(() => {
				  document.querySelector("body").classList.add("locked");
				}, 20);
  	} else {
  		//otherwise, remove open from this one
    	document.querySelector("body").classList.remove("locked");
    	setTimeout(() => {
				  this.classList.remove("open");
				}, 20);
  	}
}

//This lets you close them with escape

function escapeClose (e) {
    var openModal = document.querySelectorAll(".image-wrapper.open");
    if(openModal.length !== 0) {
        document.querySelector("body").classList.remove("locked");
        setTimeout(() => {
			  	openModal[0].classList.remove("open");
			  }, 20);
    }
}

//And THIS lets you close them with an x button inside
var closeButtons = document.querySelectorAll(".close-button");

for (i = 0; i < closeButtons.length; i++) {
  closeButtons[i].addEventListener("click", buttonClose);
}

function buttonClose() {
  var openModal = this.closest(".open");
  document.querySelector("body").classList.remove("locked");
  setTimeout(() => {
  	openModal.classList.remove("open");
  }, 20);
}

//This lets you tab left & right

//This lets all display images open to a modal view
var leftArrow = document.querySelectorAll(".left-arrow");
//add listeners to all of the icons
for (i = 0; i < leftArrow.length; i++) {
  leftArrow[i].addEventListener('click', tabLeft);
}

//This lets all display images open to a modal view
var rightArrow = document.querySelectorAll(".right-arrow");
//add listeners to all of the icons
for (i = 0; i < rightArrow.length; i++) {
  rightArrow[i].addEventListener('click', tabRight);
}

function tabLeft() {
  var openModal = document.querySelectorAll(".image-wrapper.open");
  if(openModal.length > 0) {

  	openModal[0].classList.remove("open");
    
    if(openModal[0].previousElementSibling !== null && openModal[0].previousElementSibling.classList.contains("image-wrapper")) {
      	openModal[0].previousElementSibling.classList.add("open");
      	document.querySelector("body").classList.add("locked");
    } else {
    	if(document.querySelectorAll(".image-wrapper.open").length == 0) {
    		setTimeout(() => {
    			document.querySelector("body").classList.remove("locked");
    		}, 20);
    	}
    }
  }
}

function tabRight() {
  var openModal = document.querySelectorAll(".image-wrapper.open");
  if(openModal.length > 0) {

  	openModal[0].classList.remove("open");

    if(openModal[0].nextElementSibling !== null && openModal[0].nextElementSibling.classList.contains("image-wrapper")) {
      	openModal[0].nextElementSibling.classList.add("open");
      	document.querySelector("body").classList.add("locked");
    } else {
      	if(document.querySelectorAll(".image-wrapper.open").length == 0) {
      	setTimeout(() => {
    			document.querySelector("body").classList.remove("locked");
    		}, 20);
    	}
    }
  }
}
