import { Fragment } from "react";
import { useParams } from "react-router-dom";
import cards from "./data/cards.json";

export default function CardPage() {
  const { id } = useParams();
  const card = cards.find((c) => String(c.id) === String(id));
  if (!card)
    return (
      <Fragment>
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

              {/* <div className="Logo" style={{ marginTop: 30 }}>
            <img src="/images/logo.png" alt="Sheyaaka" />
          </div> */}
            </div>
          </div>

          <div className="GoldLine" />
        </div>
      </Fragment>
    );
  // useEffect(() => {
  //   if (!card) navigate("/not-found", { replace: true });
  // }, [card, navigate]);

  if (!card) return null;

  const generateVCard = (card) => {
    return `
BEGIN:VCARD
VERSION:3.0
N:${card.name};
FN:${card.name}
ORG:${card.company || ""}
TITLE:${card.title || ""}
${card.phones1 ? `TEL;TYPE=WORK:${card.phones1}` : ""}
${card.phones2 ? `TEL;TYPE=CELL:${card.phones2}` : ""}
${card.phones3 ? `TEL;TYPE=CELL:${card.phones3}` : ""}
EMAIL:${card.email || ""}
URL:${card.website || ""}
END:VCARD
`.trim();
  };

  const downloadVCard = (card) => {
    const vcard = generateVCard(card);
    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${card.name}.vcf`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="MainBox">
      <div className="MainImage">
        <img src={card.image} alt={card.name} />
      </div>

      <div className="GoldLine" />

      <div className="ContentBox">
        <div className="contactCard d-flex align-items-start justify-content-between">
          <div className="contactLeft">
            <div className="contactName">{card.name}</div>
            <div className="contactTitle">{card.title}</div>

            {card.website && (
              <a
                className="contactLink"
                href={card.website}
                target="_blank"
                rel="noreferrer"
              >
                {card.website.replace(/^https?:\/\//, "")}
              </a>
            )}

            <div className="contactLines">
              {card.phones1 && (
                <div className="contactLine">
                  <i className="fas fa-phone-alt"></i>{" "}
                  <span>{card.phones1}</span>
                </div>
              )}

              {card.phones2 && (
                <div className="contactLine">
                  <i className="fab fa-whatsapp"></i>{" "}
                  <span>{card.phones2}</span>
                </div>
              )}

              {card.phones3 && (
                <div className="contactLine">
                  <i className="fab fa-whatsapp"></i>{" "}
                  <span>{card.phones3}</span>
                </div>
              )}

              {card.email && (
                <div className="contactLine">
                  <span>{card.email}</span>
                </div>
              )}
            </div>
          </div>

          <div className="contactRight">
            <a
              href="https://goo.gl/maps/ynPo15N6QfgCszPn9"
              className="map"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/images/pin.png" alt="Location" />
            </a>

            <span className="map phone" onClick={() => downloadVCard(card)}>
              <i
                className="fas fa-cloud-download-alt"
                style={{ marginTop: "9px" }}
              ></i>
            </span>

            <div className="saveText">Save Contact</div>
          </div>
        </div>

        <div className="Logo">
          <img src="/images/logo.png" alt="Sheyaaka" />
        </div>
      </div>

      <div className="GoldLine" />
    </div>
  );
}
