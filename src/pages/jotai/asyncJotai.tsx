import React, { useEffect, useState } from "react";
import { Checkbox, Input, Modal, Switch } from "antd";
import { Link } from "react-router";
import { useAtom } from "jotai";
import LinkButton from "../../components/linkButton";
import { addAtom, checkedbox, dataAtom, deleteAtom, editAtom, getAtom } from "../../store/jotai/todos";


const AsyncJotai = () => {
  const [data] = useAtom(dataAtom);
  const [, getUser] = useAtom(getAtom);
  const [, deleteUser] = useAtom(deleteAtom);
  const [, addUser] = useAtom(addAtom);
  const [, editUser] = useAtom(editAtom);
  const [, checkout] = useAtom(checkedbox);

  const [openAdd, setOpenAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStatus, setNewStatus] = useState(false);

  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editStatus, setEditStatus] = useState(false);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("all");

  const handleEdit = () => {
    editUser({
      id: editId,
      name: editName,
      status: editStatus,
    });
    setOpenEdit(false);
    setEditId(null);
    setEditName("");
    setEditStatus(false);
  };

  const handleAdd = () => {
    addUser({
      name: newName,
      status: newStatus,
    });
    setOpenAdd(false);
    setNewName("");
    setNewStatus(false);
  };

  useEffect(() => {
    getUser()
  }, []);

  const filteredData = data
    .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
    .filter((item) => {
      if (selected === "active") return item.status === true;
      if (selected === "inactive") return item.status == false;
      return true;
    });

  return (
    <>
      <main>
        <div className="mb-10 flex justify-start">
          <Link to="/jotai ">
            <LinkButton text="Sync" />
          </Link>
        </div>
        <div className="mb-10 flex items-center justify-end gap-[10px]">
          <Input
            style={{ width: "500px" }}
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button
            onClick={() => setOpenAdd(true)}
            className="px-4 z-30 py-2 bg-rose-400 rounded-md text-white relative font-semibold after:-z-20 after:absolute after:h-1 after:w-1 after:bg-rose-800 after:left-5 overflow-hidden after:bottom-0 after:translate-y-full after:rounded-md after:hover:scale-[300] after:hover:transition-all after:hover:duration-700 after:transition-all after:duration-700 transition-all duration-700 [text-shadow:3px_5px_2px_#be123c;] hover:[text-shadow:2px_2px_2px_#fda4af] text-[17px]"
          >
            Add User
          </button>
        </div>
        <section className="flex flex-wrap justify-end items-center gap-[10px]">
          {filteredData.map((e) => {
            return (
              <div
                key={e.id}
                className="max-w-sm w-90 p-4 rounded-2xl bg-pink-50 border border-pink-200 shadow-md hover:shadow-pink-200 transition"
              >
                <h1 className="text-xl font-semibold text-pink-600 mb-1">
                  {e.name}
                </h1>
                <p
                  className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
                    e.status
                      ? "bg-pink-200 text-green-700"
                      : "bg-pink-100 text-red-400"
                  }`}
                >
                  {e.status ? "Active" : "Inactive"}
                </p>
                <div className="mt-10 flex items-center gap-[10px]">
                  <button
                    onClick={() => deleteUser(e.id)}
                    className="px-4 py-1 rounded-md bg-rose-600 text-white text-sm font-bold hover:bg-rose-700 transition"
                  >
                    DELETE
                  </button>
                  <button
                    onClick={() => {
                      setOpenEdit(true);
                      setEditId(e.id);
                      setEditName(e.name);
                      setEditStatus(e.status);
                    }}
                    className="px-3 py-1 rounded-full border border-pink-400 text-pink-500 text-sm hover:bg-pink-50 transition"
                  >
                    Edit
                  </button>
                  <Switch checked={e.status} onClick={() => checkout(e.id)} className="pink-switch" />
                  <Link to={`/infoAsyncJotai/${e.id}`}>
                    <button className="px-3 py-1 rounded-full border border-pink-400 text-pink-500 text-sm hover:bg-pink-50 transition">
                      Info
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      <Modal
        title={"Add User"}
        open={openAdd}
        onOk={handleAdd}
        onCancel={() => setOpenAdd(false)}
      >
        <Input
          placeholder="Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <Checkbox
          checked={newStatus}
          onChange={(e) => setNewStatus(e.target.checked)}
        />
      </Modal>

      <Modal
        title={"Edit User"}
        open={openEdit}
        onOk={handleEdit}
        onCancel={() => setOpenEdit(false)}
      >
        <Input
          placeholder="Name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
        />
        <Checkbox
          checked={editStatus}
          onChange={(e) => setEditStatus(e.target.checked)}
        />
      </Modal>
    </>
  );
};

export default AsyncJotai;
