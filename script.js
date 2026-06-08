const words = [
    "iOS Developer",
    "Manual QA Engineer",
    "IT Monitoring Specialist"
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  
  const typing = document.querySelector(".typing");
  
  function type() {
    if (charIndex < words[wordIndex].length) {
      typing.textContent += words[wordIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, 100);
    } else {
      setTimeout(erase, 1500);
    }
  }
  
  function erase() {
    if (charIndex > 0) {
      typing.textContent =
        words[wordIndex].substring(0, charIndex - 1);
  
      charIndex--;
      setTimeout(erase, 50);
    } else {
      wordIndex++;
  
      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
  
      setTimeout(type, 500);
    }
  }
  
  //type();
  
  window.addEventListener("scroll", () => {
  
    const scroll =
      document.documentElement.scrollTop;
  
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
  
    const progress = (scroll / height) * 100;
  
    const bar = document.getElementById("progress");
  
    if (bar) {
      bar.style.width = progress + "%";
    }
  });