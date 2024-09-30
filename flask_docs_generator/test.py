import asyncio

async def my_async_function():
    print("Starting function")
    await asyncio.sleep(10)  # Simulate an async task like I/O operation
    print("Function executed")

async def call_function():
    print("Before function")
    await my_async_function()  # This will pause execution until the function is complete
    print("After function")

# To run it
asyncio.run(call_function())
