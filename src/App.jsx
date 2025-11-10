  import { useState } from 'react'
  import Modal from './components/Modal'
  import './App.css'

  function App() {
    const [modalState, setModalState] = useState(false)
    const [formData, setFormData] = useState([])
    const [editData, setEditData] = useState({})
    const [editIndex, setEditIndex] = useState(null)

    function modalHandler() {
      setModalState(prevModal => !prevModal)
    }

    function handleDelete(index){
      const postDeleteFormData = formData.filter((_, i)=> i != index)
      setFormData(postDeleteFormData)    
    }

    function handleUpdate(index){
      const prePopData = formData[index]
      setEditData(prePopData)
      setEditIndex(index)
      modalHandler()
      console.log(prePopData , editIndex)
    }

    const data = formData.map((entry, index) =>
      <tr key={index}>
        <td>{index + 1}</td>
        <td>{entry.name}</td>
        <td>{entry.desc}</td>
        <td>{entry.gender}</td>
        <td>
          <button onClick={()=>handleUpdate(index)}>Update</button>
          <button onClick={()=>handleDelete(index)}>Delete</button>
        </td>
      </tr>
    )

    return (
      <>
        <h1>Crud App</h1>
        <button id='addBtn' onClick={()=>{
          setEditData({})
          setEditIndex(null)
          modalHandler()}
        }>Add</button>

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Desc</th>
              <th>Gender</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data}
          </tbody>

        </table>

        {modalState && <Modal
          modalHandler={modalHandler}
          formData={setFormData}
          editData = {editData}
          editIndex = {editIndex}
        />}
      </>
    )
  }

  export default App
