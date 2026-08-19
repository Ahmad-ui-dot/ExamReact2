import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteImage, deleteUser, getUser } from "./store/Todostore"
import { Button } from "./components/ui/button"
import AddDialog from './dialog/AddDialog';
import { Swiper , SwiperSlide } from 'swiper/react';
import { Navigation , Pagination } from "swiper/modules";
export default function App() {
  const { data } = useSelector((state) => state.data)
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    dispatch(getUser())
  }, [dispatch])
  return (
    <div>
      <div className="max-w-[1300px] m-auto flex justify-between items-center">
        <h1 className="text-[40px]">Users</h1>
        <Button onClick={() => setOpen(true)}>Add user</Button>
      </div>
      <div className="flex flex-wrap gap-[40px] max-w-[1300px] m-auto mr-[-50px]">
        {
          data.map((el) => {
            return <div className="w-[300px] p-[10px] shadow-2xl rounded-[20px]" key={el.id}>
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{
                  clickable: true,
                }}
                className="h-[280px] w-full"
              >

                {el.images?.length > 0 ? (

                  el.images.map((image) => (

                    <SwiperSlide key={image.id}>

                      <div className="relative h-[280px] w-full bg-slate-100">


                        <img
                          src={`https://to-dos-api.softclub.tj/images/${image.imageName}`}
                          alt={el.name}
                          className="h-[100%] w-[100%] object-cover"
                        />


                        <Button
                          variant="destructive"
                          size="icon"
                          className="absolute right-3 top-3 z-20 h-9 w-9 rounded-full shadow-lg"
                          onClick={() =>
                            dispatch(deleteImage(image.id))
                          }
                        >
                          X
                        </Button>

                      </div>

                    </SwiperSlide>

                  ))

                ) : (

                  <SwiperSlide>

                    <div className="flex h-[280px] items-center justify-center bg-slate-200">

                      <p className="text-sm text-slate-500">
                        No image
                      </p>

                    </div>

                  </SwiperSlide>

                )}

              </Swiper>
              <h1 className="text-[25px] mt-[10px]">{el.name}</h1>
              <div className="flex justify-between items-center mt-[10px]">
                <h1 className="text-gray-500 text-[20px]">{el.description}</h1>
                <h1>{el.isCompleted ? "Active" : "Inactive"}</h1>
              </div>
              <div className="mt-[10px]">
                <Button onClick={() => dispatch(deleteUser(el.id))}>delete</Button>
              </div>
            </div>
          })
        }
      </div>
      <AddDialog open={open} setOpen={setOpen} />
    </div>
  )
}
