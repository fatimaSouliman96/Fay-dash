import * as React from 'react';
import { styled } from '@mui/system';
import {
  TablePagination,
  tablePaginationClasses as classes,
} from '@mui/base/TablePagination';
import FirstPageRoundedIcon from '@mui/icons-material/FirstPageRounded';
import LastPageRoundedIcon from '@mui/icons-material/LastPageRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import '../style/table.css'
import clsx from 'clsx';
import { useState } from 'react';
import SurePopUp from '../../../../components/surePopUp/SurePopUp';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Skeleton } from '@mui/material';
import { useNavigate } from 'react-router';
import { baseUrl } from '../../../../constant/baseUrl';


export default function TableCustomized({ data, fetchData }) {
  const navigate = useNavigate()
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [styleDelete, setStyleDelete] = useState("")
  const [styleEdit, setStyleEdit] = useState("")
  const [styleEditPassword, setStyleEditPassword] = useState("")
  const [openPob, setOpenPob] = useState(false)

  
  const rows = data
  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  ///////// delete ///////////
  const [idUser, setIdUser] = useState()
  const [name, setName] = useState()
  const [email, setEmail] = useState()

  const onClickTrash = (id) => {
    setIdUser(id)
    setOpenPob(true)
  }

  const closeTrash = () => {
    setOpenPob(false)
  }

  const deleteUser = (id) => {
    console.log(id)
    axios.request({
      method: "delete",
      url: `${baseUrl}api/users/${idUser}`,
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
        "Accept": "Application/json",
        "Access-Control-Allow-Headers": "Origin, X-Requested-With, Content-Type, Accept",
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, PUT, PATCH, DELETE',
        'Content-Type': 'imageFile.type'
      }
    }).then(function () {
      toast.success("The user deleted successfully")
      fetchData()
      setOpenPob(false)
    })
      .catch(function () {
        toast.error("failed to delete user")
      })
    setStyleDelete("")
  }

  const [show, setShow] = useState(false)
  const [styleEditlLo, setStyleEditlLo] = useState("")
  const [styleEditDiv, setStyleEditlDiv] = useState("hidden")

  const handellEdit = (id) => {
    console.log(id)
    navigate("edit-user", {state: {id: id}})
  }

  const closeEdit = () => {
    setStyleEdit("")
  }


 
  return (
    <Root sx={{ width: '100%', maxWidth: '100%' }}>
      <table aria-label="custom pagination table" className='table-data' >
        <thead>
          <tr style={{ backgroundColor: "#071321", color: "#D7E6EA" }} >
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Created At</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {(rowsPerPage > 0
            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            : rows
          ).map((row, index) => (
            <tr key={index} className={clsx(
              "",
              {
                "bg-slate-300"
                  : row.isAdmin == 1
              }
            )}>
              <td style={{ width: 100 }} align="left">
                {row.id}
              </td>
              <td style={{ width: 100 }} align="left">
                {row.name}
              </td>
              <td style={{ width: 100 }} align="left">
                {row.email}
              </td>
              <td style={{ width: 100 }} align="left">
                {row.created_at.slice(0, 10)}
              </td>
            <td style={{ width: 120 }} align="right">
                <div className='flex gap-3' >
                  <button onClick={() => handellEdit(row.id)} className='text-white w-28 text-sm p-1 bg-green-700 rounded-lg font-bold'>Edit</button>
                  <button className='text-white w-28 text-sm p-1 bg-red-700 rounded-lg font-bold' onClick={() => onClickTrash(row.id)} >Delete</button>
                </div>
              </td>

            </tr>

          ))}

          {emptyRows > 0 && (
            <tr style={{ height: 34 * emptyRows }}>
              <td colSpan={3} aria-hidden />
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr>
            <CustomTablePagination
              rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
              colSpan={4}
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              slotProps={{
                select: {
                  'aria-label': 'rows per page',
                },
                actions: {
                  showFirstButton: true,
                  showLastButton: true,
                  slots: {
                    firstPageIcon: FirstPageRoundedIcon,
                    lastPageIcon: LastPageRoundedIcon,
                    nextPageIcon: ChevronRightRoundedIcon,
                    backPageIcon: ChevronLeftRoundedIcon,
                  },
                },
              }}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </tr>
        </tfoot>
      </table>

        <SurePopUp openPob={openPob} deleteFun={() => deleteUser(idUser)} hndelClosePob={closeTrash} item={"user"} />
            
      <div className={` ${styleEdit} un-show`} >
      <div className={styleEditlLo} >
        <Skeleton style={{width:"20rem", height:"100px"}} />
      </div>  
      </div>
    </Root>
  );
}

const blue = {
  50: '#F0F7FF',
  200: '#A5D8FF',
  400: '#3399FF',
  900: '#003A75',
};

const grey = {
  50: '#F3F6F9',
  100: '#E5EAF2',
  200: '#DAE2ED',
  300: '#C7D0DD',
  400: '#B0B8C4',
  500: '#9DA8B7',
  600: '#6B7A90',
  700: '#434D5B',
  800: '#303740',
  900: '#1C2025',
};

const Root = styled('div')(
  ({ theme }) => `
  border-radius: 12px;
  border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
  overflow: clip;

  table {
    font-family: 'IBM Plex Sans', sans-serif;
    font-size: 0.875rem;
    border-collapse: collapse;
    border: none;
    width: 500px;
    margin: -1px;
  }

  td,
  th {
    border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
    text-align: left;
    padding: 8px;
  }

  `,
);

const CustomTablePagination = styled(TablePagination)(
  ({ theme }) => `
  & .${classes.spacer} {
    display: none;
  }

  & .${classes.toolbar}  {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    padding: 4px 0;

    @media (min-width: 768px) {
      flex-direction: row;
      align-items: center;
    }
  }

  & .${classes.selectLabel} {
    margin: 0;
  }

  & .${classes.select}{
    font-family: 'IBM Plex Sans', sans-serif;
    padding: 2px 0 2px 4px;
    border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
    border-radius: 6px; 
    background-color: transparent;
    color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
    transition: all 100ms ease;

    &:hover {
      background-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[50]};
      border-color: ${theme.palette.mode === 'dark' ? grey[600] : grey[300]};
    }

    &:focus {
      outline: 3px solid ${theme.palette.mode === 'dark' ? blue[400] : blue[200]};
      border-color: ${blue[400]};
    }
  }

  & .${classes.displayedRows} {
    margin: 0;

    @media (min-width: 768px) {
      margin-left: auto;
    }
  }

  & .${classes.actions} {
    display: flex;
    gap: 6px;
    border: transparent;
    text-align: center;
  }

  & .${classes.actions} > button {
    display: flex;
    align-items: center;
    padding: 0;
    border: transparent;
    border-radius: 50%;
    background-color: transparent;
    border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
    color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
    transition: all 120ms ease;

    > svg {
      font-size: 22px;
    }

    &:hover {
      background-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[50]};
      border-color: ${theme.palette.mode === 'dark' ? grey[600] : grey[300]};
    }

    &:focus {
      outline: 3px solid ${theme.palette.mode === 'dark' ? blue[400] : blue[200]};
      border-color: ${blue[400]};
    }

    &:disabled {
      opacity: 0.3;
      &:hover {
        border: 1px solid ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
        background-color: transparent;
      }
    }
  }
  `,
);
