/* One toggle for every show/hide button.
   getComputedStyle reads the display the user actually sees (your CSS file included);
   element.style only reads inline styles, which caused the two-click bug. */
function toggle(selector) {
  var el = document.querySelector(selector);
  if (getComputedStyle(el).display === "none") {
    el.style.display = "block";
  } else {
    el.style.display = "none";
  }
}

/*Button function for search bar*/
function showCourse() {
    var search, filter, searchData, li, a, i, textValue;
    search = document.getElementById("search-box");
    filter = search.value.toUpperCase();
    searchData = document.getElementById("search-box-content");
    li = searchData.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
        a = li[i].getElementsByTagName("a")[0];
        textValue = a.textContent || a.innerText;
        if (textValue.toUpperCase().indexOf(filter) > -1) {
            li[i].style.display = "";
        } else {
            li[i].style.display = "none";
        }
    }
}

/*Location Tab function*/
function openTab(evt, cityName) {
  var i, tabdata, tablinks;
  tabdata = document.getElementsByClassName("tab-data");
  for (i = 0; i < tabdata.length; i++) {
    tabdata[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tab-links");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }
 document.getElementById(cityName).style.display = "block";
  evt.currentTarget.className += " active";
}
