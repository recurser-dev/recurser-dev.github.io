import type { BlogContent } from '@/content/data';

export const blogContent: BlogContent[] = [
    {
        type: 'paragraph',
        content: 'This platform was designed to be event-driven and highly scalable. Using AWS Lambda for serverless functions allowed us to run custom automation scripts in response to triggers like file uploads to S3 or messages in an SQS queue.'
    },
    {
        type: 'image',
        src: 'https://placehold.co/1200x675.png',
        alt: 'Serverless Workflow Diagram',
        caption: 'Diagram illustrating the flow of data from an event trigger to a Lambda function.',
        aiHint: 'workflow diagram'
    },
    {
        type: 'code',
        lang: 'python',
        content: `
import json
import boto3

s3 = boto3.client('s3')

def lambda_handler(event, context):
    # Get the bucket and key from the event
    bucket = event['Records'][0]['s3']['bucket']['name']
    key = event['Records'][0]['s3']['object']['key']
    
    try:
        # Get the object from S3
        response = s3.get_object(Bucket=bucket, Key=key)
        
        # Process the file content
        content = response['Body'].read().decode('utf-8')
        print(f"File content: {content}")
        
        return {'status': 'success'}
        
    except Exception as e:
        print(e)
        raise e
`
    },
    {
        type: 'paragraph',
        content: 'One key learning was the importance of idempotent design in serverless functions. Ensuring that a function can run multiple times with the same event without causing issues is crucial for building a reliable system.'
    }
];
