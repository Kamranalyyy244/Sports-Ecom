var faqPages = document.getElementsByClassName("faq-page");

for (var i = 0; i < faqPages.length; i++) {
  faqPages[i].addEventListener("click", function() {
    this.classList.toggle("active");

    var faqPageBody = this.nextElementSibling;
    if (faqPageBody.style.maxHeight){
      faqPageBody.style.maxHeight = null;
      var btn1 = this.getElementsByTagName("span")[0];
      btn.innerHTML = "+";
    } 
    else {
      faqPageBody.style.maxHeight = faqPageBody.scrollHeight + "px";
      var btn1 = this.getElementsByTagName("span")[0];
      btn.innerHTML = "-";
    } 
  });
}