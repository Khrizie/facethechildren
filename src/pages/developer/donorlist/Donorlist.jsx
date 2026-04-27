import React from "react";
import Layout from "../Layout";
import { FaIndent, FaPlus } from "react-icons/fa";
import { StoreContext } from "../../../store/StoreContext";
import { setIsAdd } from "../../../store/StoreAction";
import DonorlistList from "./DonorlistList";
import ModalAddDonorlist from "./ModalAddDonorlist";

const Donorlist = () => {
  const { store, dispatch } = React.useContext(StoreContext);
  const [itemEdit, setItemEdit] = React.useState(null);
    const handleShowNavigation = () => {};


  const handleAdd = () => {
    dispatch(setIsAdd(true));
    setItemEdit(null);
  };
  return (
    <>
      <Layout menu="donorlist">
        <div className="flex items-center justify-between w-full">
          {/* page header */}
         <button
              onClick={handleShowNavigation}
              className={`py-4 pl-1 pr-4 text-gray-600 bg-white z-50 flex items-center rounded-br-sm focus:outline-0 cursor-pointer duration-200 ease-in`}
                title={store.isNavFullShow ? "Expand" : "Collapse"}
            >
              <FaIndent
              className={`text-sm hover:text-secondary ${
                !store.isNavFullShow && "rotate-180"
              }`}
              /><h1 className="px-4">Donor List</h1>
            </button>
          <div>
            <button
              type="button"
              className="flex items-center gap-1 hover:underline"
              onClick={handleAdd}
            >
              <FaPlus className="text-primary" />
              Add
            </button>
          </div>
        </div>
        {/* page content */}
        <div>
          <DonorlistList itemEdit={itemEdit} setItemEdit={setItemEdit} />
        </div>
      </Layout>

      {store.isAdd && (
        <ModalAddDonorlist itemEdit={itemEdit}></ModalAddDonorlist>
      )}
    </>
  );
};

export default Donorlist;
