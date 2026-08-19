import { addUser } from "@/store/Todostore";
import { Button } from "../components/ui/button";
import { useDispatch } from "react-redux";
import { DialogContent , DialogDescription , DialogTitle , DialogHeader , Dialog } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
export default function AddDialog({open , setOpen}) {
  const dispatch = useDispatch()
    function Submit(e){
      e.preventDefault()
        const form = e.target;
    const image = form.image.files[0];

    const formData = new FormData();

    formData.append("name", form.name.value);
    formData.append("description", form.description.value);
    formData.append("images", image);

    dispatch(addUser(formData));

    form.reset();

    setOpen(false);
    }
  return (
    <div>
       <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>

          <DialogDescription>
            Add a new user to your list.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={Submit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Name
            </label>

            <Input
              name="name"
              placeholder="Enter name"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Description
            </label>

            <Input required name="description" placeholder="Enter description"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Image
            </label>

            <Input name="image" type="file" accept="image/*" required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Select
            </label>
          <select className="w-[100%] mt-[20px]" name="select">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          </div>
             
          <div className="flex justify-end">
            <Button type="submit">  Add User</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
    </div>
  )
}
