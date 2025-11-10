import { useEffect, useState } from "react"

export default function Modal(props) {
    const [name, setName] = useState(props.editData.name || '')
    const [desc, setDesc] = useState(props.editData.desc || '')
    const [gender, setGender] = useState(props.editData.gender || '')

  function handleSubmit(event) {
    event.preventDefault()

    const data = { name, desc, gender }

    if (props.editIndex !== null) {

      // ✅ Update existing record
      props.formData(prev =>
        prev.map((item, index) =>
          index === props.editIndex ? data : item
        )
      )
    } else {
        
      // ✅ Add new record
      props.formData(prev => [...prev, data])
    }

    props.modalHandler()

    setName('')
    setDesc('')
    setGender('')
  }

    useEffect(() => {
        if (props.editData) {
            setName(props.editData.name || '')
            setDesc(props.editData.desc || '')
            setGender(props.editData.gender || '')
        }
    }, [props.editData])

    return (
        <div className="modal-container">
            <form onSubmit={handleSubmit}>
                <h2>{props.editIndex !== null ? "Update Details" : "Add Details"}</h2>
                <label htmlFor="name">Name:</label>
                <input onChange={(e) => setName(e.target.value)} type="text" name="name" id="name" value={name} required />

                <label htmlFor="Desc">Description:</label>
                <textarea onChange={(e) => setDesc(e.target.value)} name="Desc" id="Desc" value={desc} required></textarea>

                <fieldset className="gender-field" >
                    <legend >Gender:</legend>
                    <label>
                        <input onChange={(e) => setGender(e.target.value)} type="radio" name="gender" checked={gender === 'male'} value="male" required /> Male
                    </label>
                    <label>
                        <input onChange={(e) => setGender(e.target.value)} type="radio" name="gender" checked={gender === 'female'} value="female" required /> Female
                    </label>
                </fieldset>

                <div className="button-group">
                    <button type="submit" className="submit-btn">
                        {props.editIndex !== null ? "Update" : "Submit"}
                    </button>
                    <button type="button" className="cancel-btn" onClick={props.modalHandler}>Cancel</button>
                </div>
            </form>
        </div>
    )
}
