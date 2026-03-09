const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const payload = Object.fromEntries(formData.entries());
  console.log('Đơn đặt bàn/đặt hàng:', payload);
  alert('Đơn đã gửi!');
  bookingForm.reset();
});
