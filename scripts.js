document.addEventListener('DOMContentLoaded', function(){
  const body = document.getElementById('body')
  const quote = document.getElementById('quote')
  const aurthor = document.getElementById('aurthor')
  const reload = document.getElementById('reload')
  const copy = document.getElementById('copy')
  const save = document.getElementById('save')
  const img = document.getElementById('img')
  const popup = document.getElementById('popup')
  const close = document.getElementById('close')
  
  const quoteLink = 'https://cors-anywhere.herokuapp.com/https://stoic.tekloon.net/stoic-quote'
  
  //how image gets combetyed to base64
  async function getBase64Image(url) {
  const res = await fetch(url);
  const blob = await res.blob();
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

  window.onload = async function(){
  // Fetch and convert image to base64
  let base64 = await getBase64Image("https://cors-anywhere.herokuapp.com/https://picsum.photos/200?blur=1");

  // Apply as background
  body.style.background = `url('${base64}') center/cover no-repeat`;
}

  // getting the quote from api
  const getQuote = async (link)=>{
    try{
      const response = await fetch(link)
      const data = await response.json()
      console.log(data)
 // display quote and author in the provided tag
      quote.textContent = data.data.quote
      aurthor.textContent = data.data.author
    }catch(error){
      quote.textContent = 'QUOTES UNAVAILABLE'
      console.log('error, you encountered', error)
    }
  }
  
  getQuote(quoteLink)
  // reloads page on click
  reload.addEventListener('click', function(){
    location.reload()
  })
  
  copy.addEventListener('click', function(){
    let url = window.location.href;
    navigator.clipboard.writeText(`${quote.textContent}-${aurthor.textContent}`).then(() => {
        alert("copied successfully!");
    });
  })
  
  save.addEventListener("click", function() {
    html2canvas(body).then(canvas => {
      img.src = canvas.toDataURL("image/png");
      popup.appendChild(img);
      download.href = img.src
      download.download = quote.png
      popup.showModal()// show image
      popup.style.display = 'flex'
  });
  });
  
  close.addEventListener('click', function(){
    popup.close()
    popup.style.display = 'none'
  })
})