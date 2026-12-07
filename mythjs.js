//Tab Code

var tabButtons = document.getElementsByClassName("tab-button");

for (let i = 0; i < tabButtons.length; i++) {
	tabButtons[i].addEventListener("click", changeTab);
}

function changeTab() {
	var tabButton = event.target.closest(".tab-button");
	var activeTabId = tabButton.id.replace("-button","");
	var activeTab = document.getElementById(activeTabId);

	var active = document.querySelectorAll(".active");

	active.forEach(active => {
	  active.classList.remove('active');
	});

	activeTab.classList.add("active");
	tabButton.classList.add("active");
}

//Modified WME code
//for prev/next/nav links, get all myth names

mythList = ["morpho", "cobalt", "archer", "friday", "florian", "tartetatin", "eli", "neptune"];
var currentmyth = document.getElementById("name").innerHTML.toLowerCase();
var prevmyth = undefined;
var nextmyth = undefined;

//get the nav menu
var dropwdown = document.getElementById("nav-dropdown");
//iterature through the list, and add everyone to the dropdown
for (i = 0; i < mythList.length; i++) {
	if (currentmyth != mythList[i]) {
		//don't add if it's the current myth
		dropwdown.innerHTML += '<option value="' + mythList[i] + '">' + mythList[i].charAt(0).toUpperCase() + mythList[i].slice(1) + '</option>';
	} else {
		//set prev and next based on where the match is in the list
		prevmyth = parseInt([i]) - parseInt("1");
		nextmyth = parseInt([i]) + parseInt("1");
	}
}

//add event listener on change
dropwdown.addEventListener("change", jumpPage)
function jumpPage() {
	//and jump to the selected option's page
	window.location.href = dropwdown.value + ".html";
}

//grab our next and previous buttons
var prevButton = document.getElementById("prev");
var nextButton = document.getElementById("next");

prevButton.href = mythList[prevmyth] + ".html";
nextButton.href = mythList[nextmyth] + ".html";


//disable if we're on first or last
if (mythList[prevmyth] == undefined) {
	prevButton.href = "";
	prevButton.classList.add("disabled");
	prevButton.setAttribute("tabindex","-1");
}

if (mythList[nextmyth] == undefined) {
	nextButton.href = "";
	nextButton.classList.add("disabled");
	nextButton.setAttribute("tabindex","-1");
}


////////////////////////

