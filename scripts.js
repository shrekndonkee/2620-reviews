import { myReviwes } from "./data/myreview.mjs";
console.log(myReviwes);

const htmlEl = document.getElementById('reviews');


myReviwes.forEach(r => {


//Create a section for one review
const rSection = document.createElement('section')
rSection.className = "p-4 border border-solid border-mynavy rounded bg-mygrey-5"

//Build the Reviewers Name
const thename = document.createElement('h2')
thename.className = "text-2xl text-mynavy"
thename.textContent = r.reviewer

//Build the Comments
const theappraisal = document.createElement('p')
theappraisal.textContent = r.comment
theappraisal.className = "text-mygrey-60 font-stack"

//Build the Stars
const thestars = document.createElement('div')
thestars.className = "flex my-4"
for (let i = 0; i < 5; i++) {
  //console.log(r.review.stars)
  const starimage = document.createElement('img')
  console.log(r.rating)
  i < r.rating ? starimage.src = "../images/star-fill.svg" : starimage.src = "../images/star-unfill.svg"
  starimage.className = "w-4 mr-1"
  thestars.appendChild(starimage)
}


rSection.appendChild(thename);
rSection.appendChild(thestars);
rSection.appendChild(theappraisal);
htmlEl.appendChild(rSection);

})
