import { CreateMusicIcon } from "../ui/icons"

const CreateInput = () => {
    
    return(
        <div className="bg-gray-300 mt-[30px] rounded-lg shadow-md p-4 flex items-center">
        <input
          type="text"
          placeholder="An electronic ballad song about wanting to be with you"
          className="flex-1 p-2 border rounded"
        />
        <button className="ml-4 py-2 px-4 bg-gradient-to-r from-blue-400 to-purple-600 text-white rounded flex items-center">
          Create
          <CreateMusicIcon />
        </button>
      </div>
    )
}

export default CreateInput