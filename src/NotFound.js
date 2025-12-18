export default function NotFound() {
  return (
    <div className="MainBox NotFoundPage">
      <div className="MainImage">
        <img src="/images/logo.png" alt="Not Found" />
      </div>

      <div className="GoldLine" />

      <div className="ContentBox">
        <div style={{ textAlign: "center", padding: "40px 20px" }}>
          <h2 style={{ marginBottom: 10 }}>E-Card Not Found</h2>
          <p style={{ marginBottom: 25, opacity: 0.8 }}>
            The link you opened is invalid or the card has been removed.
          </p>
        </div>
      </div>

      <div className="GoldLine" />
    </div>
  );
}
