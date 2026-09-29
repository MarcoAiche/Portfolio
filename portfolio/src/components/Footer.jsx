import React from "react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {year} Marco Aichholzer. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
