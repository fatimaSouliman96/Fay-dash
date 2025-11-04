import { Modal } from '@mui/material'
import { Box } from '@mui/system';
import { BiTrash } from 'react-icons/bi'
import { MdCancel } from 'react-icons/md'

export default function SurePopUp({ item, hndelClosePob, deleteFun, openPob }) {

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "fit",
    p: 4,
  };

  return (
    <Modal
      open={openPob}
      onClose={() => hndelClosePob()}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
       <Box sx={style}>
      <div className='w-full rounded-lg bg-white h-fit flex flex-col justify-center items-center p-5 mt-24 gap-5' >
        <h1 className='text-xl font-bold' >Are you sure </h1>
        <h1 className='text-xl font-bold' >you want to delete {item} ? </h1>

        <div className='flex gap-2 justify-center pt-2' >

          <button onClick={() => deleteFun()} className='btn flex items-center justify-center gap-1 bg-red-600 p-2 text-white rounded-lg w-28' >
            <BiTrash />
            Delete</button>
          <button style={{ backgroundColor: "#071321" }} onClick={() => hndelClosePob()} className='btn flex items-center justify-center gap-1  p-2 text-white rounded-lg w-28'>
            <MdCancel style={{ color: "white" }} />
            cancel</button>
        </div>
      </div>
      </Box>
    </Modal>
  )
}
