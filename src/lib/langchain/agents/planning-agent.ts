`
"Given the task [TASK_DESCRIPTION], please:

    Identify the type of media involved and the final desired outcome.
    Break down the main task into logical subtasks, specifying the input and output for each subtask.
    Determine the appropriate tools from the library to complete each subtask, considering filetypes, input, output, cost, and description.

Examples:

Task: Transform the audio into text, and crop each word out of the audio

    Media Type: Audio
    Desired Outcome: Text transcription and individual word audio files
    Subtasks:
        Convert audio to text
        Identify word boundaries
        Crop audio segments
        Save audio files
        Zip the files

Task: Crop people out of the video and save them into files

    Media Type: Video
    Desired Outcome: Individual video files of each person
    Subtasks:
        Identify people in the video
        Crop video segments
        Save video files
        Zip the files"

`;