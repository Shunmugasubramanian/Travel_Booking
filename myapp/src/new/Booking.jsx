import axios from 'axios';

const handleSubmit = async () => {
  try {
    await axios.post('http://localhost:5000/api/bookings', {
      name,
      destination,
      date,
      travelers,
    });
    alert('Booking successful!');
  } catch (error) {
    console.error(error);
    alert('Booking failed');
  }
};
