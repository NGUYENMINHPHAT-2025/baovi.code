// Sự kiện click vào lá thư để mở popup
document.getElementById("letter").addEventListener("click", () => {
  document.getElementById("messageBox").style.display = "flex";
});

// 👉 Bạn có thể đổi nội dung lời nhắn ở đây
document.getElementById("customMessage").innerText = "Em là món quà tuyệt vời nhất mà cuộc đời đã trao cho anh ❤️";
