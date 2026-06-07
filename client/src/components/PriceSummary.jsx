const PriceSummary = ({ serviceCount = 0, totalDuration = '0 min', totalPrice = 0, appointmentId = '' }) => {
  const displayAppointmentId = appointmentId.length > 8 ? `${appointmentId.slice(0, 8)}...` : appointmentId;

  return (
    <div className="booking-price-summary">
      <div className="booking-price-summary__row">
        <span>Services</span>
        <strong>{serviceCount}</strong>
      </div>
      <div className="booking-price-summary__row">
        <span>Total duration</span>
        <strong>{totalDuration}</strong>
      </div>
      <div className="booking-price-summary__row booking-price-summary__row--total">
        <span>Total price</span>
        <strong>₹{Number(totalPrice || 0)}</strong>
      </div>
      {appointmentId ? (
        <div className="booking-price-summary__row booking-price-summary__row--quiet">
          <span>Appointment</span>
          <strong className="booking-price-summary__id" title={appointmentId}>{displayAppointmentId}</strong>
        </div>
      ) : null}
    </div>
  );
};

export default PriceSummary;
