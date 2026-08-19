import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteImage, deleteUser, getUser } from "./store/Todostore"
import { Button } from "./components/ui/button"
import AddDialog from './dialog/AddDialog'

export default function App() {
  const { data } = useSelector((state) => state.data)
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    dispatch(getUser())
  }, [dispatch])

  return (
    <div>
      <div className="max-w-[1300px] m-auto flex justify-between items-center py-6">
        <h1 className="text-[40px] font-bold">Users</h1>
        <Button onClick={() => setOpen(true)}>Add user</Button>
      </div>

      <div className="flex flex-wrap mr-[-60px] gap-[40px] max-w-[1300px] m-auto">
        {data.map((el) => {
          return (
            <div className="w-[300px] p-[10px] shadow-2xl rounded-[20px] bg-white" key={el.id}>
              
              <div className="relative h-[280px] w-full overflow-hidden rounded-[15px]">
                {el.images?.length > 0 ? (
                  <div className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scrollbar-none">
                    {el.images.map((image) => (
                      <div 
                        key={image.id} 
                        className="relative h-full w-full flex-shrink-0 snap-center bg-slate-100"
                      >
                        <img
                          src={`https://to-dos-api.softclub.tj/images/${image.imageName}`}
                          alt={el.name}
                          className="h-full w-full object-cover"
                        />
                        <Button
                          variant="destructive"
                          size="icon"
                          className="absolute right-3 top-3 z-20 h-8 w-8 rounded-full shadow-lg"
                          onClick={() => dispatch(deleteImage(image.id))}
                        >
                          ✕
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-200">
                    <p className="text-sm text-slate-500">No image</p>
                  </div>
                )}
              </div>

              <h1 className="text-[25px] font-semibold mt-[10px] truncate">{el.name}</h1>
              <div className="flex justify-between items-center mt-[10px]">
                <p className="text-gray-500 text-[18px] truncate max-w-[180px]">{el.description}</p>
                <span className={`text-sm px-2 py-1 rounded ${el.isCompleted ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {el.isCompleted ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="mt-[15px]">
                <Button variant="destructive" className="w-full" onClick={() => dispatch(deleteUser(el.id))}>
                  Delete User
                </Button>
              </div>

            </div>
          )
        })}
      </div>

      <AddDialog open={open} setOpen={setOpen} />
    </div>
  )
}