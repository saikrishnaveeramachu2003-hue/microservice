"use client";

import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import axios from "axios";
import API from "../../Api";  




export default function Modals() {
  const [image, setImage] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setShow(true);
    }, 1000);

    
    axios
      .get(`${API}/image`)
      .then((res) => {
        if (res.data?.length > 0) {
          setImage(res.data[res.data.length - 1]);
        }
      })
      .catch((err) => console.log("API Error:", err));

    return () => clearTimeout(timer);
  }, []);

  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      centered
      backdrop
      keyboard
    >
      <Modal.Header closeButton />
      <Modal.Body className="text-center p-2">
        {image ? (
          <img
            src={`${API}/image/view/${image.imagename}`}
            alt="Popup"
            onClick={() => setShow(false)}
            style={{
              width: "100%",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          />
        ) : (
          <p>Loading image...</p>
        )}
      </Modal.Body>
    </Modal>
  );
}