function simulatePhishing() {
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const messageBox = document.getElementById('message');

      let message = "Be careful! This is a simulated phishing page. Never enter your credentials on suspicious websites.";

      if (!password || password.length < 6) {
        message += "<br><br> Use a strong password that includes letters, numbers, and symbols.";
      }

      messageBox.innerHTML = message;
    }