document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');
    const toggleIcons = chatToggle.querySelectorAll('i');

    // Toggle Chat Window
    const toggleChat = () => {
        chatWindow.classList.toggle('hidden');
        toggleIcons.forEach(icon => icon.classList.toggle('hidden'));
    };

    chatToggle.addEventListener('click', toggleChat);
    closeChat.addEventListener('click', toggleChat);

    // Send Message Function
    const sendMessage = () => {
        const text = userInput.value.trim();
        if (!text) return;

        // Add User Message
        addMessage(text, 'user');
        userInput.value = '';

        // Simulate Bot Response
        setTimeout(() => {
            botResponse(text);
        }, 1000);
    };

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        
        const now = new Date();
        const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

        msgDiv.innerHTML = `
            <div class="msg-content">${text}</div>
            <div class="msg-time">${sender === 'bot' ? 'Vừa xong' : timeStr}</div>
        `;

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const botResponse = (userText) => {
        let response = "Cảm ơn bạn đã nhắn tin! Đội ngũ của chúng tôi sẽ phản hồi bạn sớm nhất có thể.";
        
        const lowerText = userText.toLowerCase();
        if (lowerText.includes('xin chào') || lowerText.includes('hi') || lowerText.includes('hello')) {
            response = "Xin chào! Tôi có thể giúp gì cho bạn?";
        } else if (lowerText.includes('giá') || lowerText.includes('chi phí')) {
            response = "Chúng tôi có nhiều gói dịch vụ từ Miễn phí đến Doanh nghiệp. Bạn có thể xem chi tiết ở mục 'Bảng giá' trên trang web nhé!";
        } else if (lowerText.includes('tính năng')) {
            response = "Chatly tích hợp AI, bảo mật đa lớp và tốc độ phản hồi cực nhanh. Bạn muốn tìm hiểu kỹ về tính năng nào?";
        }

        addMessage(response, 'bot');
    };

    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Initial message animation delay
    setTimeout(() => {
        // If chat is closed, we could show a notification badge or a small tooltip
    }, 2000);
});
