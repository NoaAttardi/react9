import Alert from "react-bootstrap/Alert"

function Welcome() {
  return (
    <>
      {["dark"].map((variant) => (
        <Alert className="Dark">
          La vera Libreria è qui e ti aspetta! Non aspettare, vienici a
          trovare....
        </Alert>
      ))}
    </>
  )
}

export default Welcome
