let isModalOpen = false;
let contrastToggle = false;

function toggleContrast(){
  contrastToggle += !contrastToggle;
  if (contrastToggle) {
  document.body.classList += " dark-theme"
 }
 else {
  document.body.classList.remove("dark-theme");
 }
}

function contact (event) {
  event.preventDefault();
  const loading = document.querySelector(' .modal__overlay--loading');
  const sucess = document.querySelector(' .modal__overlay--success');
  loading.classList += " modal__overlay--visible";
  emailjs
  .sendForm(
    'service_be6psvl',
    'template_4yrzrky',
      event.target,
    '5gE2wtXRySWyHdMMi'
  ).then(() =>{
    loading.classList.remove("modal__overlay--visible");
    sucess.classList += " modal__overlay--visible";
  }).catch(() => {
    loading.classList.remove("modal__overlay--visible");
    alert(
      "the email service is temporarily unavailable. Please contact me directly at my email address"
    );
  })
}


function toggleModal() {
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}