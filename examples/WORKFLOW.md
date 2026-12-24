# Walkthrough · Prepare a small documentation update

[Deutsch](WORKFLOW.de.md) · [Installation](../docs/INSTALL.md)

This example uses synthetic data. Start AION and Ollama with an installed chat model.

1. In **Projects**, create *Documentation* with the goal *Make the first launch reproducible*. Add *Check the installation guide* and leave it open.
2. In **Knowledge**, create a note titled *Release target*. Enter *The sample targets a loopback install* and explicitly confirm saving.
3. In **Chats**, choose your model and enable **Use approved notes**. Ask *What is the release target?*. AION should list the matching note among the context it used. Check the actual wording of the response against your note.
4. Ask for a three-step installation outline. Paste the outline into the composer and use **Review draft** to request a critique. Compare the response to the actual steps before copying it into your documentation.
5. In **Developer tools**, open [sample.txt](sample.txt) and compare the reported line count and markers with the file.
6. Mark the task completed. Stop AION and restart it with the same profile to confirm that the conversation, note and task are still present.

Start a separate trial with a new `AION_DATA_DIR` if you want to repeat the example in a clean workspace.
