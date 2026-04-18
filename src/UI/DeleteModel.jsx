import { customStyles } from "../utils/styles";
import ReactModal from "react-modal";

ReactModal.setAppElement("#root");

function DeleteModel({ handleDelete, showModal, setShowModal }) {
  return (
    <ReactModal
      isOpen={showModal}
      onRequestClose={() => setShowModal(false)}
      style={customStyles}
    >
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Confirm Delete Shipment?</h2>
        <p className="mb-6 text-gray-600">
          This will permanently remove the shipment.
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={() => setShowModal(false)}
            className="px-4 py-2 border rounded text-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </ReactModal>
  );
}

export default DeleteModel;
